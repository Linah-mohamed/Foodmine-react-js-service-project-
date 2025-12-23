import { Injectable, NotFoundException, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  private transformUser(user: any): any {
    const userObj = user?.toJSON ? user.toJSON() : user;
    if (userObj?._id && !userObj.id) {
      userObj.id = userObj._id.toString();
      delete userObj._id;
    }
    if (userObj?.__v !== undefined) {
      delete userObj.__v;
    }
    return userObj;
  }

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async create(userData: {
    email: string;
    name: string;
    password: string;
    address?: string;
    isAdmin?: boolean;
  }): Promise<any> {
    // Check if user already exists
    const existingUser = await this.userModel.findOne({ email: userData.email }).exec();
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await this.hashPassword(userData.password);

    // Create user
    const user = new this.userModel({
      ...userData,
      password: hashedPassword,
      isAdmin: userData.isAdmin || false,
      isBlocked: false,
    });

    const savedUser = await user.save();
    const userJson = this.transformUser(savedUser);

    // Generate JWT token
    const payload = {
      id: userJson.id,
      email: userJson.email,
      isAdmin: userJson.isAdmin,
    };

    const secret = process.env.JWT_SECRET || 'your-secret-key';
    const token = jwt.sign(payload, secret, { expiresIn: '24h' });

    return {
      token,
      ...userJson,
    };
  }

  async login(email: string, password: string): Promise<any> {
    const user = await this.userModel.findOne({ email }).exec();
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Check if user is blocked
    if (user.isBlocked) {
      throw new UnauthorizedException('Account is blocked');
    }

    // Verify password
    const isPasswordValid = await this.comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const userJson = this.transformUser(user);

    // Generate JWT token
    const payload = {
      id: userJson.id,
      email: userJson.email,
      isAdmin: userJson.isAdmin,
    };

    const secret = process.env.JWT_SECRET || 'your-secret-key';
    const token = jwt.sign(payload, secret, { expiresIn: '24h' });

    return {
      token,
      ...userJson,
    };
  }

  async findAll(searchTerm?: string): Promise<any[]> {
    const query: any = {};
    if (searchTerm) {
      query.$or = [
        { name: { $regex: searchTerm, $options: 'i' } },
        { email: { $regex: searchTerm, $options: 'i' } },
      ];
    }

    const users = await this.userModel.find(query).exec();
    return users.map(user => this.transformUser(user));
  }

  async findOne(id: string): Promise<any> {
    const user = await this.userModel.findById(id).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.transformUser(user);
  }

  async findByEmail(email: string): Promise<any> {
    const user = await this.userModel.findOne({ email }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.transformUser(user);
  }

  async update(id: string, updateData: {
    name?: string;
    address?: string;
    email?: string;
    isAdmin?: boolean;
  }): Promise<any> {
    const user = await this.userModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.transformUser(user);
  }

  async updateProfile(id: string, updateData: {
    name?: string;
    address?: string;
  }): Promise<any> {
    const user = await this.userModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.transformUser(user);
  }

  async changePassword(id: string, oldPassword: string, newPassword: string): Promise<void> {
    const user = await this.userModel.findById(id).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isPasswordValid = await this.comparePassword(oldPassword, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Old password is incorrect');
    }

    const hashedPassword = await this.hashPassword(newPassword);
    user.password = hashedPassword;
    await user.save();
  }

  async toggleBlock(id: string): Promise<boolean> {
    const user = await this.userModel.findById(id).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.isBlocked = !user.isBlocked;
    await user.save();
    return user.isBlocked;
  }

  async delete(id: string): Promise<void> {
    const result = await this.userModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('User not found');
    }
  }
}


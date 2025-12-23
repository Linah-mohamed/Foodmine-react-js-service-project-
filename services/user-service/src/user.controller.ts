import { Controller, Post, Put, Get, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { UsersService } from './users/users.service';
import { User } from './common/decorators/user.decorator';

function toBoolean(value: any): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return value.trim().toLowerCase() === 'true';
  return false;
}

function isAdminEmail(email: string | undefined): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  const allowList = (process.env.ADMIN_EMAILS || 'admin1@gmail.com')
    .split(',')
    .map(e => e.trim().toLowerCase())
    .filter(Boolean);
  return allowList.includes(normalized);
}

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.usersService.login(body.email, body.password);
  }

  @Post('register')
  async register(@Body() body: {
    email: string;
    name: string;
    password: string;
    address?: string;
    isAdmin?: boolean;
  }) {
    // Check if admin email
    const isAdmin = toBoolean(body.isAdmin) || isAdminEmail(body.email);
    return this.usersService.create({
      ...body,
      isAdmin,
    });
  }

  @Put('updateProfile')
  async updateProfile(@Body() body: { id: string; name?: string; address?: string }, @User() user: any) {
    const userId = body.id || user?.id;
    if (!userId) {
      throw new Error('User ID is required');
    }
    return this.usersService.updateProfile(userId, {
      name: body.name,
      address: body.address,
    });
  }

  @Put('changePassword')
  async changePassword(@Body() body: { id: string; oldPassword: string; newPassword: string }, @User() user: any) {
    const userId = body.id || user?.id;
    if (!userId) {
      throw new Error('User ID is required');
    }
    await this.usersService.changePassword(userId, body.oldPassword, body.newPassword);
    return { message: 'Password changed successfully' };
  }

  // Admin routes
  @Get('getAll')
  async getAll(@Query('searchTerm') searchTerm?: string) {
    return this.usersService.findAll(searchTerm);
  }

  @Put('toggleBlock/:userId')
  async toggleBlock(@Param('userId') userId: string) {
    const isBlocked = await this.usersService.toggleBlock(userId);
    return isBlocked;
  }

  @Get('getById/:userId')
  async getById(@Param('userId') userId: string) {
    return this.usersService.findOne(userId);
  }

  @Put('update')
  async updateAdmin(@Body() body: { id: string; name?: string; email?: string; address?: string; isAdmin?: boolean }) {
    const { id, ...updateData } = body;
    return this.usersService.update(id, updateData);
  }

  @Delete('delete/:userId')
  async deleteUser(@Param('userId') userId: string) {
    await this.usersService.delete(userId);
    return { message: 'User deleted successfully' };
  }
}

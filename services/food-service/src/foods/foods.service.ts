import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Food, FoodDocument } from './schemas/food.schema';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';

@Injectable()
export class FoodsService {
  constructor(@InjectModel(Food.name) private foodModel: Model<FoodDocument>) {}

  // Helper method to transform MongoDB document _id to id
  private transformFood(food: any): any {
    const foodObj = food?.toJSON ? food.toJSON() : food;
    if (foodObj?._id && !foodObj.id) {
      foodObj.id = foodObj._id.toString();
      delete foodObj._id;
    }
    if (foodObj?.__v !== undefined) {
      delete foodObj.__v;
    }
    return foodObj;
  }

  async create(createFoodDto: CreateFoodDto): Promise<Food> {
    const createdFood = new this.foodModel(createFoodDto);
    const saved = await createdFood.save();
    return this.transformFood(saved);
  }

  async findAll(): Promise<Food[]> {
    const foods = await this.foodModel.find().exec();
    return foods.map(food => this.transformFood(food));
  }

  async findOne(id: string): Promise<Food> {
    // Check if ID is provided
    if (!id || typeof id !== 'string' || id.trim() === '') {
      throw new BadRequestException('Food ID is required');
    }

    // Validate MongoDB ObjectId format
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid food ID format: ${id}. Expected a valid MongoDB ObjectId.`);
    }

    try {
      const food = await this.foodModel.findById(id).exec();
      if (!food) {
        throw new NotFoundException(`Food with ID ${id} not found`);
      }
      return this.transformFood(food);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      // Log unexpected errors for debugging
      console.error('Error finding food:', error);
      throw new BadRequestException(`Error retrieving food with ID: ${id}`);
    }
  }

  async update(id: string, updateFoodDto: UpdateFoodDto): Promise<Food> {
    // Validate MongoDB ObjectId format
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid food ID format: ${id}`);
    }

    try {
      const updatedFood = await this.foodModel
        .findByIdAndUpdate(id, updateFoodDto, { new: true })
        .exec();
      
      if (!updatedFood) {
        throw new NotFoundException(`Food with ID ${id} not found`);
      }
      
      return this.transformFood(updatedFood);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(`Invalid food ID: ${id}`);
    }
  }

  async remove(id: string): Promise<void> {
    // Validate MongoDB ObjectId format
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid food ID format: ${id}`);
    }

    try {
      const result = await this.foodModel.findByIdAndDelete(id).exec();
      if (!result) {
        throw new NotFoundException(`Food with ID ${id} not found`);
      }
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(`Invalid food ID: ${id}`);
    }
  }

  async searchFoods(searchTerm: string): Promise<Food[]> {
    const regex = new RegExp(searchTerm, 'i');
    const foods = await this.foodModel
      .find({
        $or: [
          { name: regex },
          { tags: { $in: [regex] } },
          { origins: { $in: [regex] } },
        ],
      })
      .exec();
    return foods.map(food => this.transformFood(food));
  }

  async findByTag(tag: string): Promise<Food[]> {
    const foods = await this.foodModel.find({ tags: tag }).exec();
    return foods.map(food => this.transformFood(food));
  }

  async getAllTagsWithCount(): Promise<Array<{ name: string; count: number }>> {
    const foods = await this.foodModel.find().exec();
    const tagCountMap = new Map<string, number>();

    foods.forEach((food) => {
      food.tags?.forEach((tag) => {
        tagCountMap.set(tag, (tagCountMap.get(tag) || 0) + 1);
      });
    });

    return Array.from(tagCountMap.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }
}


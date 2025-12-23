import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { FoodsService } from './foods.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@Controller('foods')
export class FoodsController {
  constructor(
    private readonly foodsService: FoodsService,
    private readonly jwtService: JwtService,
  ) {}

  @Get('tags')
  async getAllTags() {
    return this.foodsService.getAllTagsWithCount();
  }

  @Get('search/:searchTerm')
  async searchFoods(@Param('searchTerm') searchTerm: string) {
    return this.foodsService.searchFoods(searchTerm);
  }

  @Get('tag/:tag')
  async findByTag(@Param('tag') tag: string) {
    return this.foodsService.findByTag(tag);
  }

  // TEST ENDPOINT: Generate test admin token (for testing without user service)
  // Must be before @Get(':foodId') to avoid route conflict
  @Get('test/admin-token')
  getTestAdminToken() {
    const payload = {
      id: 'test-admin-id',
      email: 'admin@test.com',
      isAdmin: true,
    };

    const token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET || 'your-secret-key',
      expiresIn: '24h',
    });

    return {
      message: 'Test admin token generated. Use this token in Authorization header.',
      token,
      payload,
      usage: {
        header: 'Authorization: Bearer <token>',
        note: 'This token is valid for 24 hours. Use it to test admin endpoints.',
      },
    };
  }

  @Get(':foodId')
  async findOne(@Param('foodId') foodId: string) {
    return this.foodsService.findOne(foodId);
  }

  @Get()
  async findAll() {
    return this.foodsService.findAll();
  }

  @Post()
  @UseGuards(JwtAuthGuard, AdminGuard)
  async create(@Body() createFoodDto: CreateFoodDto) {
    return this.foodsService.create(createFoodDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  async update(
    @Param('id') id: string,
    @Body() updateFoodDto: UpdateFoodDto,
  ) {
    return this.foodsService.update(id, updateFoodDto);
  }

  @Delete(':foodId')
  @UseGuards(JwtAuthGuard, AdminGuard)
  async remove(@Param('foodId') foodId: string) {
    await this.foodsService.remove(foodId);
    return { message: 'Food deleted successfully' };
  }
}


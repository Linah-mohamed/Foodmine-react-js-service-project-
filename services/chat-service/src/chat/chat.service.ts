import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ChatService {
  private readonly foodServiceUrl = process.env.FOOD_SERVICE_URL || 'http://localhost:3002';

  constructor(private readonly httpService: HttpService) {}

  async getReply(message: string): Promise<string> {
    // Check if OpenAI API key is configured
    const openaiApiKey = process.env.OPENAI_API_KEY;
    
    if (openaiApiKey) {
      try {
        // Call OpenAI API
        const response = await firstValueFrom(
          this.httpService.post(
            'https://api.openai.com/v1/chat/completions',
            {
              model: 'gpt-3.5-turbo',
              messages: [
                {
                  role: 'system',
                  content: 'You are a helpful food assistant. Help users find foods based on nutritional information like calories, protein, fat, carbs, and dietary preferences.',
                },
                {
                  role: 'user',
                  content: message,
                },
              ],
              max_tokens: 150,
              temperature: 0.7,
            },
            {
              headers: {
                'Authorization': `Bearer ${openaiApiKey}`,
                'Content-Type': 'application/json',
              },
            },
          ),
        );

        return response.data.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
      } catch (error: any) {
        console.error('OpenAI API error:', error.response?.data || error.message);
        // Fall back to nutritional search
        return this.searchFoodsByNutrition(message);
      }
    }

    // Try nutritional search first, then fall back to default
    return this.searchFoodsByNutrition(message);
  }

  private async searchFoodsByNutrition(message: string): Promise<string> {
    try {
      // Parse nutritional criteria from message
      const criteria = this.parseNutritionalCriteria(message);
      
      // If no criteria found, use default reply
      if (!criteria.hasAnyCriteria) {
        return this.getDefaultReply(message);
      }

      // Get all foods from food service
      const foodsResponse = await firstValueFrom(
        this.httpService.get(`${this.foodServiceUrl}/api/foods`)
      );
      const allFoods = foodsResponse.data || [];

      // Filter foods based on criteria
      const matchingFoods = allFoods.filter((food: any) => {
        if (criteria.protein !== null && food.protein < criteria.protein) return false;
        if (criteria.caloriesMin !== null && food.calories < criteria.caloriesMin) return false;
        if (criteria.caloriesMax !== null && food.calories > criteria.caloriesMax) return false;
        if (criteria.fat !== null && food.fat > criteria.fat) return false;
        if (criteria.carbs !== null && food.carbs > criteria.carbs) return false;
        return true;
      });

      if (matchingFoods.length === 0) {
        return `I couldn't find any foods matching your criteria. Try adjusting your nutritional requirements.`;
      }

      // Format response
      let response = `I found ${matchingFoods.length} food${matchingFoods.length > 1 ? 's' : ''} matching your criteria:\n\n`;
      matchingFoods.slice(0, 5).forEach((food: any, index: number) => {
        response += `${index + 1}. **${food.name}** - `;
        response += `${food.calories} cal, `;
        response += `${food.protein}g protein, `;
        response += `${food.fat}g fat, `;
        response += `${food.carbs}g carbs`;
        response += `\n`;
      });

      if (matchingFoods.length > 5) {
        response += `\n...and ${matchingFoods.length - 5} more.`;
      }

      return response;
    } catch (error: any) {
      console.error('Error searching foods:', error.message);
      return this.getDefaultReply(message);
    }
  }

  private parseNutritionalCriteria(message: string): {
    hasAnyCriteria: boolean;
    protein: number | null;
    caloriesMin: number | null;
    caloriesMax: number | null;
    fat: number | null;
    carbs: number | null;
  } {
    const lowerMessage = message.toLowerCase();
    const criteria = {
      hasAnyCriteria: false,
      protein: null as number | null,
      caloriesMin: null as number | null,
      caloriesMax: null as number | null,
      fat: null as number | null,
      carbs: null as number | null,
    };

    // Extract protein (e.g., "protein 30", "protein: 30")
    const proteinMatch = lowerMessage.match(/\bprotein\s*:?\s*(\d+)/i);
    if (proteinMatch) {
      criteria.protein = parseInt(proteinMatch[1], 10);
      criteria.hasAnyCriteria = true;
    }

    // Extract calories (e.g., "calories 400 to 600", "calories 400-600", "calories: 400")
    const caloriesRangeMatch = lowerMessage.match(/\bcalories?\s*:?\s*(\d+)\s*(?:to|-|and)\s*(\d+)/i);
    const caloriesSingleMatch = lowerMessage.match(/\bcalories?\s*:?\s*(\d+)/i);
    
    if (caloriesRangeMatch) {
      criteria.caloriesMin = parseInt(caloriesRangeMatch[1], 10);
      criteria.caloriesMax = parseInt(caloriesRangeMatch[2], 10);
      criteria.hasAnyCriteria = true;
    } else if (caloriesSingleMatch) {
      const cal = parseInt(caloriesSingleMatch[1], 10);
      criteria.caloriesMin = Math.max(0, cal - 100);
      criteria.caloriesMax = cal + 100;
      criteria.hasAnyCriteria = true;
    }

    // Extract fat (e.g., "fat 15", "fat: 15")
    const fatMatch = lowerMessage.match(/\bfat\s*:?\s*(\d+)/i);
    if (fatMatch) {
      criteria.fat = parseInt(fatMatch[1], 10);
      criteria.hasAnyCriteria = true;
    }

    // Extract carbs (e.g., "carbs 30", "carbs: 30", "carbohydrates 30")
    const carbsMatch = lowerMessage.match(/\b(?:carbs?|carbohydrates?)\s*:?\s*(\d+)/i);
    if (carbsMatch) {
      criteria.carbs = parseInt(carbsMatch[1], 10);
      criteria.hasAnyCriteria = true;
    }

    return criteria;
  }

  private getDefaultReply(message: string): string {
    const lowerMessage = message.toLowerCase();

    // Simple keyword-based responses
    if (lowerMessage.includes('protein') || lowerMessage.includes('calories') || 
        lowerMessage.includes('fat') || lowerMessage.includes('carbs')) {
      return 'I can help you search for foods based on nutritional information. Try using our search filters with specific values like "Protein 30 Calories 400 to 600 Fat 15".';
    }

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || 
        lowerMessage.includes('hey')) {
      return 'Hello! I\'m here to help you find foods. You can search by nutritional information like protein, calories, fat, and carbs.';
    }

    if (lowerMessage.includes('help')) {
      return 'I can help you search for foods. You can specify nutritional requirements like protein, calories, fat, or carbs. For example: "Protein 30 Calories 400 to 600".';
    }

    return 'I can help you find foods based on nutritional information. Try asking about protein, calories, fat, or carbs. For example: "Show me foods with 30g protein and 400-600 calories".';
  }
}


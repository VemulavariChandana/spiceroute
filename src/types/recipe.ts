export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: RecipeCategory;
  cookingTime: number; // in minutes
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  image: string;
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

export type RecipeCategory = 'snacks' | 'starters' | 'main-course' | 'desserts';

export interface RecipeCategoryInfo {
  id: RecipeCategory;
  name: string;
  description: string;
  image: string;
}
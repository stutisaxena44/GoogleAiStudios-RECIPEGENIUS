export enum DietType {
  VEG = 'Vegetarian',
  NON_VEG = 'Non-Vegetarian',
  EGG = 'Contains Egg'
}

export enum BudgetLevel {
  LOW = 'Budget Friendly',
  MEDIUM = 'Moderate',
  HIGH = 'Premium'
}

export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard'
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  timeMinutes: number;
  budget: BudgetLevel;
  diet: DietType;
  difficulty?: Difficulty;
  region?: string;
  ingredients?: string[]; 
}

export interface RecipeDetail extends Recipe {
  steps: string[];
  utensils: string[];
  tips: string[];
  fullIngredients: string[]; // More detailed with quantities
}

export interface PlatingIdea {
  title: string;
  description: string;
  technique: string;
}

export enum SortOption {
  TIME_ASC = 'Time (Shortest)',
  TIME_DESC = 'Time (Longest)',
  BUDGET_ASC = 'Budget (Low to High)',
  BUDGET_DESC = 'Budget (High to Low)',
}

export interface FilterState {
  diet: DietType | 'All';
}
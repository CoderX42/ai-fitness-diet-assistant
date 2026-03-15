export interface User {
  id: string;
  email: string;
  phone?: string;
  nickname: string;
  avatar?: string;
  gender: 'male' | 'female' | 'other';
  birthDate?: string;
  height?: number;
  weight?: number;
  targetWeight?: number;
  fitnessGoal: string;
  activityLevel: string;
  dietaryPreference?: string[];
  allergies?: string[];
  healthConditions?: string[];
  role: 'user' | 'admin';
  isActive: boolean;
  createdAt: string;
}

export interface BodyData {
  id: string;
  userId: string;
  date: string;
  weight: number;
  height?: number;
  bmi?: number;
  bodyFat?: number;
  muscleMass?: number;
  boneMass?: number;
  waterPercentage?: number;
  visceralFat?: number;
  basalMetabolicRate?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  arm?: number;
  thigh?: number;
  calf?: number;
  shoulder?: number;
  neck?: number;
  notes?: string;
  createdAt: string;
}

export interface Exercise {
  id: string;
  name: string;
  nameEn?: string;
  description?: string;
  category: 'strength' | 'cardio' | 'flexibility' | 'balance' | 'sport';
  muscleGroups: string[];
  secondaryMuscles?: string[];
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions?: string[];
  tips?: string[];
  warnings?: string[];
  videoUrl?: string;
  imageUrls?: string[];
  caloriesPerMinute?: number;
  isSystem: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface WorkoutPlan {
  id: string;
  userId: string;
  name: string;
  description?: string;
  goal: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  durationWeeks: number;
  daysPerWeek: number;
  schedule: WorkoutDay[];
  isActive: boolean;
  isSystem: boolean;
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

export interface WorkoutDay {
  dayOfWeek: number;
  name: string;
  exercises: WorkoutSet[];
  restDay: boolean;
}

export interface WorkoutSet {
  exerciseId: string;
  sets: number;
  reps?: number;
  duration?: number;
  weight?: number;
  restSeconds: number;
  notes?: string;
}

export interface Recipe {
  id: string;
  name: string;
  description?: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'pre_workout' | 'post_workout';
  cuisine?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  prepTime: number;
  cookTime: number;
  servings: number;
  ingredients: Ingredient[];
  steps: CookingStep[];
  nutrition: Nutrition;
  nutritionPerServing: Nutrition;
  tags?: string[];
  dietaryTags?: string[];
  imageUrls?: string[];
  videoUrl?: string;
  isSystem: boolean;
  isActive: boolean;
  rating?: number;
  ratingCount?: number;
  createdAt: string;
}

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  category?: string;
  optional?: boolean;
}

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sodium?: number;
}

export interface CookingStep {
  stepNumber: number;
  description: string;
  duration?: number;
  imageUrl?: string;
  tips?: string;
}

export interface MealPlan {
  id: string;
  userId: string;
  name: string;
  description?: string;
  goal: string;
  durationDays: number;
  dailyCalories: number;
  macroRatio: {
    protein: number;
    carbs: number;
    fat: number;
  };
  schedule: MealDay[];
  isActive: boolean;
  isAIGenerated: boolean;
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

export interface MealDay {
  dayOfWeek: number;
  meals: {
    type: string;
    items: MealItem[];
  }[];
  dailyNutrition?: Nutrition;
}

export interface MealItem {
  recipeId: string;
  servings: number;
  scheduledTime?: string;
}

export interface ShoppingList {
  id: string;
  userId: string;
  mealPlanId?: string;
  name: string;
  items: ShoppingItem[];
  isCompleted: boolean;
  createdAt: string;
}

export interface ShoppingItem {
  ingredientName: string;
  amount: number;
  unit: string;
  category: string;
  purchased: boolean;
  recipeIds: string[];
}

export interface AIAnalysis {
  id: string;
  userId: string;
  type: 'body_data' | 'meal_plan' | 'workout_plan' | 'comprehensive';
  inputData: any;
  outputData: any;
  isApplied: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface PaginationData<T> {
  list: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

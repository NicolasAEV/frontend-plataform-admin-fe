import {
  UserRole,
  RoutineType,
  AssignmentStatus,
  MealType,
  NutritionAssignmentStatus,
} from './api.types';

// User & Auth
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

// Client
export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  height?: number;
  weight?: number;
  goals?: string;
  medicalNotes?: string;
  isActive: boolean;
  coachId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClientProgress {
  id: string;
  clientId: string;
  recordDate: string;
  weight?: number;
  bodyFatPercentage?: number;
  muscleMass?: number;
  measurements?: {
    chest?: number;
    biceps?: number;
    waist?: number;
    hips?: number;
    quads?: number;
    calves?: number;
  };
  notes?: string;
  photos?: string[];
  createdAt: string;
  updatedAt: string;
}

// Routines
export interface Exercise {
  id: string;
  name: string;
  sets: number;
  repsScheme: string;
  restSeconds?: number;
  weight?: string;
  notes?: string;
  videoUrl?: string;
  orderIndex: number;
  muscleGroups?: string[];
  routineId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Routine {
  id: string;
  title: string;
  description?: string;
  type: RoutineType;
  durationWeeks?: number;
  tags?: string[];
  createdById: string;
  clientId?: string; // Si existe, es una rutina personalizada para ese cliente
  client?: Client; // Relación con el cliente (si es personalizada)
  isArchived: boolean;
  exercises?: Exercise[];
  createdAt: string;
  updatedAt: string;
}

export interface RoutineAssignment {
  id: string;
  routineId: string;
  clientId: string;
  startDate: string;
  endDate?: string;
  status: AssignmentStatus;
  notes?: string;
  weeklyFrequency?: number; // Cuántas veces por semana
  recommendedDays?: number[]; // Días recomendados [0-6]
  routine?: Routine;
  client?: Client;
  createdAt: string;
  updatedAt: string;
}

// Nutrition
export interface Food {
  id: string;
  name: string;
  quantity: string;
  unit: string;
  calories?: number;
  macros?: {
    protein: number;
    carbs: number;
    fats: number;
  };
  preparationNotes?: string;
  mealId: string;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;
}

export interface Meal {
  id: string;
  name: string;
  type: MealType;
  suggestedTime?: string;
  orderIndex: number;
  nutritionPlanId: string;
  notes?: string;
  foods?: Food[];
  createdAt: string;
  updatedAt: string;
}

export interface NutritionPlan {
  id: string;
  title: string;
  description?: string;
  targetCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
  dietaryRestrictions?: string[];
  tags?: string[];
  createdById: string;
  clientId?: string; // Si existe, es un plan personalizado para ese cliente
  client?: Client; // Relación con el cliente (si es personalizado)
  isArchived: boolean;
  meals?: Meal[];
  createdAt: string;
  updatedAt: string;
}

export interface NutritionPlanAssignment {
  id: string;
  planId: string;
  clientId: string;
  startDate: string;
  endDate?: string;
  status: NutritionAssignmentStatus;
  notes?: string;
  plan?: NutritionPlan;
  client?: Client;
  createdAt: string;
  updatedAt: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalClients: number;
  activeClients: number;
  totalRoutines: number;
  totalNutritionPlans: number;
  activeAssignments: number;
}

// Client Growth Stats
export interface ClientGrowthStats {
  currentMonthClients: number;
  previousMonthClients: number;
  growthPercentage: number;
  totalClients: number;
  activeClients: number;
}

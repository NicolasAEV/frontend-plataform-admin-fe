import { nutritionApi } from '@/api/nutrition/nutrition.api';
import {
  CreateNutritionPlanDto,
  UpdateNutritionPlanDto,
  AssignNutritionPlanDto,
  UpdateNutritionAssignmentDto,
} from '@/lib/schemas/nutrition.schema';

/**
 * Nutrition Service - Business Logic Layer
 *
 * Responsibilities:
 * - Business logic and data transformations
 * - Orchestration of nutrition-related operations
 * - Macro calculations and validations
 *
 * Does NOT handle:
 * - React Query cache management (handled by hooks)
 * - React state (handled by components)
 * - HTTP calls directly (delegated to API layer)
 */
export class NutritionService {
  // ==================== Nutrition Plan CRUD ====================

  static async getPlans(
    page = 1,
    limit = 10,
    archiveFilter: 'all' | 'active' | 'archived' = 'active'
  ) {
    return nutritionApi.getPlans(page, limit, archiveFilter);
  }

  static async getPlan(id: string) {
    return nutritionApi.getPlan(id);
  }

  static async createPlan(data: CreateNutritionPlanDto) {
    // Add any business logic here before calling API
    // e.g., validate macro totals, calculate meal distribution, etc.
    return nutritionApi.createPlan(data);
  }

  static async updatePlan(id: string, data: UpdateNutritionPlanDto) {
    return nutritionApi.updatePlan(id, data);
  }

  static async deletePlan(id: string) {
    return nutritionApi.deletePlan(id);
  }

  // ==================== Archive Management ====================

  static async archivePlan(id: string) {
    return nutritionApi.archivePlan(id);
  }

  static async unarchivePlan(id: string) {
    return nutritionApi.unarchivePlan(id);
  }

  // ==================== Plan Assignments ====================

  static async assignPlan(data: AssignNutritionPlanDto) {
    // Add any business logic here
    // e.g., validate dates, check if client already has an active plan, etc.
    return nutritionApi.assignPlan(data);
  }

  static async getClientAssignments(clientId: string) {
    return nutritionApi.getClientAssignments(clientId);
  }

  static async updateAssignment(assignmentId: string, data: UpdateNutritionAssignmentDto) {
    return nutritionApi.updateAssignment(assignmentId, data);
  }

  static async removeAssignment(assignmentId: string) {
    return nutritionApi.removeAssignment(assignmentId);
  }

  // ==================== Business Logic Methods ====================

  /**
   * Validates if a nutrition plan can be assigned to a client
   */
  static validateAssignment(data: AssignNutritionPlanDto): { valid: boolean; error?: string } {
    const startDate = new Date(data.startDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (startDate < today) {
      return {
        valid: false,
        error: 'La fecha de inicio no puede ser anterior a hoy',
      };
    }

    if (data.endDate) {
      const endDate = new Date(data.endDate);
      if (endDate <= startDate) {
        return {
          valid: false,
          error: 'La fecha de fin debe ser posterior a la fecha de inicio',
        };
      }
    }

    return { valid: true };
  }

  /**
   * Calculates total calories from macros
   * Protein: 4 cal/g, Carbs: 4 cal/g, Fats: 9 cal/g
   */
  static calculateCaloriesFromMacros(protein: number, carbs: number, fats: number): number {
    return protein * 4 + carbs * 4 + fats * 9;
  }

  /**
   * Validates if macro distribution is balanced
   */
  static validateMacros(protein: number, carbs: number, fats: number): {
    valid: boolean;
    warnings?: string[];
  } {
    const warnings: string[] = [];
    const totalCalories = this.calculateCaloriesFromMacros(protein, carbs, fats);

    const proteinPercent = (protein * 4) / totalCalories * 100;
    const carbsPercent = (carbs * 4) / totalCalories * 100;
    const fatsPercent = (fats * 9) / totalCalories * 100;

    // General healthy ranges
    if (proteinPercent < 10) {
      warnings.push('El porcentaje de proteína es muy bajo (< 10%)');
    }
    if (proteinPercent > 35) {
      warnings.push('El porcentaje de proteína es muy alto (> 35%)');
    }
    if (fatsPercent < 20) {
      warnings.push('El porcentaje de grasas es muy bajo (< 20%)');
    }
    if (fatsPercent > 35) {
      warnings.push('El porcentaje de grasas es muy alto (> 35%)');
    }

    return {
      valid: warnings.length === 0,
      warnings: warnings.length > 0 ? warnings : undefined,
    };
  }

  /**
   * Checks if a nutrition plan is currently active
   */
  static isPlanActive(plan: any): boolean {
    return !plan.isArchived;
  }

  /**
   * Calculates the total number of meals in a plan
   */
  static getTotalMeals(plan: any): number {
    return plan.meals?.length ?? 0;
  }
}

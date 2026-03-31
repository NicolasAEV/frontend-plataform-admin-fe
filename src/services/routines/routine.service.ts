import { routineApi } from '@/api/routines/routine.api';
import {
  CreateRoutineDto,
  UpdateRoutineDto,
  AssignRoutineDto,
  UpdateRoutineAssignmentDto,
} from '@/lib/schemas/routine.schema';

/**
 * Routine Service - Business Logic Layer
 *
 * Responsibilities:
 * - Business logic and data transformations
 * - Orchestration of routine-related operations
 * - Complex validations
 *
 * Does NOT handle:
 * - React Query cache management (handled by hooks)
 * - React state (handled by components)
 * - HTTP calls directly (delegated to API layer)
 */
export class RoutineService {
  // ==================== Routine CRUD ====================

  static async getRoutines(
    page = 1,
    limit = 10,
    archiveFilter: 'all' | 'active' | 'archived' = 'active'
  ) {
    return routineApi.getRoutines(page, limit, archiveFilter);
  }

  static async getRoutine(id: string) {
    return routineApi.getRoutine(id);
  }

  static async createRoutine(data: CreateRoutineDto) {
    // Add any business logic here before calling API
    // e.g., validate exercise order, check duplicates, etc.
    return routineApi.createRoutine(data);
  }

  static async updateRoutine(id: string, data: UpdateRoutineDto) {
    return routineApi.updateRoutine(id, data);
  }

  static async deleteRoutine(id: string) {
    return routineApi.deleteRoutine(id);
  }

  // ==================== Archive Management ====================

  static async archiveRoutine(id: string) {
    return routineApi.archiveRoutine(id);
  }

  static async unarchiveRoutine(id: string) {
    return routineApi.unarchiveRoutine(id);
  }

  // ==================== Routine Assignments ====================

  static async assignRoutine(data: AssignRoutineDto) {
    // Add any business logic here
    // e.g., validate dates, check if client already has an active routine, etc.
    return routineApi.assignRoutine(data);
  }

  static async getClientAssignments(clientId: string) {
    return routineApi.getClientAssignments(clientId);
  }

  static async updateAssignment(assignmentId: string, data: UpdateRoutineAssignmentDto) {
    return routineApi.updateAssignment(assignmentId, data);
  }

  static async removeAssignment(assignmentId: string) {
    return routineApi.removeAssignment(assignmentId);
  }

  // ==================== Business Logic Methods ====================

  /**
   * Validates if a routine can be assigned to a client
   * Add custom business rules here
   */
  static validateAssignment(data: AssignRoutineDto): { valid: boolean; error?: string } {
    // Example: Check if start date is in the future
    const startDate = new Date(data.startDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (startDate < today) {
      return {
        valid: false,
        error: 'La fecha de inicio no puede ser anterior a hoy',
      };
    }

    // Check if end date is after start date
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
   * Calculates the total number of exercises in a routine
   */
  static getTotalExercises(routine: any): number {
    return routine.exercises?.length ?? 0;
  }

  /**
   * Checks if a routine is currently active
   */
  static isRoutineActive(routine: any): boolean {
    return !routine.isArchived;
  }
}

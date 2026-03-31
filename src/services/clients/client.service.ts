import { clientApi } from '@/api/clients/client.api';
import { CreateClientDto, UpdateClientDto, CreateProgressDto } from '@/lib/schemas/client.schema';

/**
 * Client Service - Business Logic Layer
 *
 * Responsibilities:
 * - Business logic and data transformations
 * - Orchestration of multiple API calls
 * - File download handling
 * - Complex validations
 *
 * Does NOT handle:
 * - React Query cache management (handled by hooks)
 * - React state (handled by components)
 * - HTTP calls directly (delegated to API layer)
 */
export class ClientService {
  // ==================== Client CRUD ====================

  static async getClients(page = 1, limit = 10) {
    return clientApi.getClients(page, limit);
  }

  static async getClient(id: string) {
    return clientApi.getClient(id);
  }

  static async createClient(data: CreateClientDto) {
    return clientApi.createClient(data);
  }

  static async updateClient(id: string, data: UpdateClientDto) {
    return clientApi.updateClient(id, data);
  }

  static async deleteClient(id: string) {
    return clientApi.deleteClient(id);
  }

  // ==================== Client Status ====================

  static async activateClient(id: string) {
    return clientApi.activateClient(id);
  }

  static async deactivateClient(id: string) {
    return clientApi.deactivateClient(id);
  }

  // ==================== Progress Tracking ====================

  static async getProgress(clientId: string) {
    return clientApi.getProgress(clientId);
  }

  static async addProgress(data: CreateProgressDto) {
    // Add any business logic here before calling API
    // e.g., validate weight ranges, calculate BMI, etc.
    return clientApi.addProgress(data);
  }

  static async updateProgress(progressId: string, data: Partial<CreateProgressDto>) {
    return clientApi.updateProgress(progressId, data);
  }

  static async deleteProgress(progressId: string) {
    return clientApi.deleteProgress(progressId);
  }

  // ==================== History ====================

  static async getRoutineHistory(clientId: string) {
    return clientApi.getRoutineHistory(clientId);
  }

  static async getNutritionHistory(clientId: string) {
    return clientApi.getNutritionHistory(clientId);
  }

  // ==================== PDF Export (Business Logic) ====================

  /**
   * Downloads routine PDF for a client
   * Handles blob conversion and browser download trigger
   */
  static async downloadRoutinePdf(clientId: string, assignmentId: string) {
    const blob = await clientApi.exportRoutinePdf(clientId, assignmentId);
    this.downloadFile(blob, `rutina-${assignmentId}.pdf`);
  }

  /**
   * Downloads nutrition plan PDF for a client
   * Handles blob conversion and browser download trigger
   */
  static async downloadNutritionPlanPdf(clientId: string, assignmentId: string) {
    const blob = await clientApi.exportNutritionPlanPdf(clientId, assignmentId);
    this.downloadFile(blob, `plan-nutricional-${assignmentId}.pdf`);
  }

  /**
   * Downloads combined PDF (routine + nutrition) for a client
   * Handles blob conversion and browser download trigger
   */
  static async downloadCombinedPdf(clientId: string) {
    const blob = await clientApi.exportCombinedPdf(clientId);
    this.downloadFile(blob, `plan-completo-${clientId}.pdf`);
  }

  // ==================== Private Helper Methods ====================

  /**
   * Generic file download handler
   * Creates temporary link, triggers download, and cleans up
   */
  private static downloadFile(blob: Blob, filename: string) {
    const url = globalThis.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    globalThis.URL.revokeObjectURL(url);
  }
}

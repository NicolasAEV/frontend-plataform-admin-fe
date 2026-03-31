import { generatePlan, modifyPlan, PlanType, ModifyPlanRequest, NutritionPace, TrainingGoal } from '@/api/chat/chat.api';

/**
 * Chat Service - Business Logic Layer
 *
 * Responsibilities:
 * - AI chat interaction logic
 * - File handling and validation
 * - Prompt processing
 *
 * Does NOT handle:
 * - React Query cache management (handled by hooks)
 * - React state (handled by components)
 * - HTTP calls directly (delegated to API layer)
 */
export class ChatService {
  // ==================== AI Plan Generation ====================

  /**
   * Generates a plan using AI based on user prompt and plan type
   */
  static async generatePlan(
    prompt: string,
    planType: PlanType,
    file?: File,
    clientId?: string,
    nutritionPace?: NutritionPace,
    trainingGoal?: TrainingGoal
  ) {
    // Add any business logic here before calling API
    // e.g., validate prompt length, file size, format, etc.

    // Validate prompt
    const validation = this.validatePrompt(prompt);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    // Validate file if provided
    if (file) {
      const fileValidation = this.validateFile(file);
      if (!fileValidation.valid) {
        throw new Error(fileValidation.error);
      }
    }

    return generatePlan(prompt, planType, file, clientId, nutritionPace, trainingGoal);
  }

  /**
   * Modifies an existing plan using AI based on modification instructions
   */
  static async modifyPlan(request: ModifyPlanRequest) {
    // Validate modification prompt
    const validation = this.validatePrompt(request.modificationPrompt);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    return modifyPlan(request);
  }

  // ==================== Business Logic Methods ====================

  /**
   * Validates the user prompt
   */
  static validatePrompt(prompt: string): { valid: boolean; error?: string } {
    if (!prompt || prompt.trim().length === 0) {
      return {
        valid: false,
        error: 'El prompt no puede estar vacío',
      };
    }

    if (prompt.length < 10) {
      return {
        valid: false,
        error: 'El prompt debe tener al menos 10 caracteres',
      };
    }

    if (prompt.length > 5000) {
      return {
        valid: false,
        error: 'El prompt no puede exceder 5000 caracteres',
      };
    }

    return { valid: true };
  }

  /**
   * Validates the uploaded file
   */
  static validateFile(file: File): { valid: boolean; error?: string } {
    // Max file size: 10MB
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return {
        valid: false,
        error: 'El archivo no puede exceder 10MB',
      };
    }

    // Allowed file types
    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/jpg',
      'text/plain',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Tipo de archivo no permitido. Use PDF, imágenes, o documentos de texto',
      };
    }

    return { valid: true };
  }

  /**
   * Formats the plan type for display
   */
  static formatPlanType(planType: PlanType): string {
    const planTypeMap: Record<PlanType, string> = {
      routine: 'Rutina de Entrenamiento',
      nutrition: 'Plan Nutricional',
    };

    return planTypeMap[planType] || planType;
  }

  /**
   * Creates a default prompt template based on plan type
   */
  static getDefaultPrompt(planType: PlanType, clientInfo?: { name: string }): string {
    if (planType === 'routine') {
      const clientName = clientInfo ? ` para ${clientInfo.name}` : '';
      return `Crea una rutina de entrenamiento${clientName} que incluya:
- Objetivos específicos
- Ejercicios con series, repeticiones y descansos
- Progresión semanal
- Consideraciones especiales`;
    }

    if (planType === 'nutrition') {
      const clientName = clientInfo ? ` para ${clientInfo.name}` : '';
      return `Crea un plan nutricional${clientName} que incluya:
- Objetivos calóricos diarios
- Distribución de macronutrientes
- Comidas detalladas con porciones
- Alternativas y recomendaciones`;
    }

    return '';
  }
}

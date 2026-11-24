/**
 * Contratos de datos para Captación de Leads y Conversión
 */

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  company?: string;
  currentWebsite?: string;
  serviceInterest: 'brand-identity' | 'high-conversion-web' | 'full-ecosystem';
  budgetTier?: 'growth' | 'scale' | 'enterprise';
  message?: string;
}

export interface LeadSubmissionResponse {
  success: boolean;
  leadId: string;
  timestamp: string;
  nextStepUrl?: string;
  message: string;
}

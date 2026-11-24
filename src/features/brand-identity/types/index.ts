/**
 * Interfaces y contratos de datos para Identidad de Marca y Sistemas Visuales
 */

export interface ColorToken {
  name: string;
  hex: string;
  role: 'primary' | 'secondary' | 'accent' | 'background' | 'surface';
  description?: string;
}

export interface TypographyToken {
  family: string;
  weights: string[];
  usage: 'display' | 'body' | 'code' | 'accent';
}

export interface BrandAsset {
  id: string;
  title: string;
  category: 'logo' | 'typography' | 'color-system' | 'editorial' | 'social-kit';
  previewUrl?: string;
  description: string;
  specs: Record<string, string>;
}

export interface BrandServiceOffering {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

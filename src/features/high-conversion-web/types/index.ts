/**
 * Interfaces y contratos de datos para Desarrollo Web de Alta Conversión con Next.js
 */

export interface WebMetric {
  name: 'LCP' | 'FID' | 'CLS' | 'FCP' | 'INP' | 'Score';
  label: string;
  value: string | number;
  benchmark: string;
  status: 'optimal' | 'acceptable' | 'critical';
}

export interface WebArchitectureFeature {
  id: string;
  title: string;
  description: string;
  stackTag: 'Next.js App Router' | 'Vercel Edge' | 'TypeScript' | 'Tailwind CSS' | 'Turbopack';
  benefit: string;
}

export interface ConversionCaseStudy {
  id: string;
  clientName: string;
  industry: string;
  baselineConversionRate: number;
  optimizedConversionRate: number;
  loadTimeSeconds: number;
  tags: string[];
}

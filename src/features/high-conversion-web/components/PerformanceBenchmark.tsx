import React from 'react';
import { Card } from '@/components/ui/Card';
import { Activity, Gauge, Check } from 'lucide-react';
import type { WebMetric } from '../types';

export const PerformanceBenchmark: React.FC = () => {
  const metrics: WebMetric[] = [
    { name: 'Score', label: 'Lighthouse Score', value: '100 / 100', benchmark: 'Media industria: 64', status: 'optimal' },
    { name: 'LCP', label: 'Largest Contentful Paint', value: '0.62 s', benchmark: 'Google objetivo: < 2.5s', status: 'optimal' },
    { name: 'FID', label: 'First Input Delay / INP', value: '12 ms', benchmark: 'Google objetivo: < 200ms', status: 'optimal' },
    { name: 'CLS', label: 'Cumulative Layout Shift', value: '0.001', benchmark: 'Google objetivo: < 0.1', status: 'optimal' },
  ];

  return (
    <section id="benchmark" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass-panel p-8 sm:p-12 rounded-3xl relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-violet/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-brand-cyan text-sm font-mono mb-2">
              <Activity className="w-4 h-4" />
              <span>CORE WEB VITALS AUDIT</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-display font-bold text-white">
              Velocidad como Factor Principal de Conversión
            </h3>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
              Cada 100ms de latencia reducida representa un aumento medible de retención y facturación en pauta de Meta Ads y Google Search.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-surface-dark px-6 py-4 rounded-2xl border border-slate-700/60 shadow-brand-glow">
            <Gauge className="w-12 h-12 text-brand-cyan animate-pulse" />
            <div>
              <span className="text-3xl font-display font-black text-white">100%</span>
              <span className="block text-xs uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Performance Ready
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric) => (
            <Card key={metric.name} className="p-5 border-slate-800 bg-surface-dark/90">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">{metric.label}</span>
              <div className="text-2xl font-display font-bold text-brand-cyan mt-1 mb-2">
                {metric.value}
              </div>
              <span className="text-xs text-slate-400 font-sans block">{metric.benchmark}</span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

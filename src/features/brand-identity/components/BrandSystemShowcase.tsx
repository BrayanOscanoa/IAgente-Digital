import React from 'react';
import { Card } from '@/components/ui/Card';

export const BrandSystemShowcase: React.FC = () => {
  const brandColors = [
    { name: 'Grafito Base', hex: '#0B0F19', class: 'bg-[#0B0F19]' },
    { name: 'Violeta Eléctrico', hex: '#7928CA', class: 'bg-[#7928CA]' },
    { name: 'Azul Cobalto', hex: '#1E40AF', class: 'bg-[#1E40AF]' },
    { name: 'Cian Neón', hex: '#00F2FE', class: 'bg-[#00F2FE]' },
  ];

  return (
    <div className="mt-12 p-8 rounded-2xl border border-slate-800 bg-surface-dark/80">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div>
          <h4 className="text-lg font-display font-semibold text-white">Tokens de Identidad de Marca</h4>
          <p className="text-xs text-slate-400">Tokens sincronizados con Tailwind CSS y tipografía dual Outfit / Inter</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-sm text-brand-cyan">Outfit (Display)</span>
          <span className="text-slate-600">|</span>
          <span className="font-sans text-sm text-slate-300">Inter (Reading)</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {brandColors.map((color) => (
          <Card key={color.hex} className="p-4 flex flex-col items-center text-center">
            <div className={`w-16 h-16 rounded-xl ${color.class} border border-white/10 shadow-lg mb-3`} />
            <span className="text-xs font-semibold text-white">{color.name}</span>
            <span className="text-[11px] font-mono text-slate-400 mt-0.5">{color.hex}</span>
          </Card>
        ))}
      </div>
    </div>
  );
};

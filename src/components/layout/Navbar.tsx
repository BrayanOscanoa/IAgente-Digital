import React from 'react';
import { Button } from '@/components/ui/Button';
import { Sparkles, ArrowRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-cobalt flex items-center justify-center shadow-brand-glow">
            <Sparkles className="w-5 h-5 text-brand-cyan" />
          </div>
          <div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              IAgencia<span className="text-brand-cyan">.digital</span>
            </span>
            <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">High Performance & Brand Systems</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#brand-identity" className="hover:text-white transition-colors">
            Identidad de Marca
          </a>
          <a href="#high-conversion-web" className="hover:text-white transition-colors">
            Sitios Web Next.js
          </a>
          <a href="#benchmark" className="hover:text-white transition-colors">
            Benchmark 100/100
          </a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Button variant="glow" size="sm" className="hidden sm:inline-flex gap-2">
            Iniciar Proyecto <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};

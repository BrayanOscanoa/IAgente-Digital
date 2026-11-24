import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800 bg-surface-dark py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-display font-bold text-lg text-white">
            IAgencia<span className="text-brand-cyan">.digital</span>
          </span>
          <p className="text-xs text-slate-400 mt-1">
            De marcas que compiten a marcas que lideran. Todos los derechos reservados &copy; {new Date().getFullYear()}.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-400">
          <span>Core Web Vitals Optimized</span>
          <span>Next.js Ready Architecture</span>
          <span>TypeScript Strict</span>
        </div>
      </div>
    </footer>
  );
};

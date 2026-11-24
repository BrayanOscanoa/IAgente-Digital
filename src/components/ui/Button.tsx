import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glow';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';

  const variants = {
    primary: 'bg-brand-violet hover:bg-[#681fb0] text-white shadow-brand-glow focus:ring-brand-violet',
    secondary: 'bg-surface-card hover:bg-surface-muted text-slate-100 border border-slate-700/60 focus:ring-slate-500',
    outline: 'border border-brand-violet/40 hover:border-brand-violet hover:bg-brand-violet/10 text-white focus:ring-brand-violet',
    ghost: 'hover:bg-surface-card/60 text-slate-300 hover:text-white',
    glow: 'bg-gradient-to-r from-brand-violet to-brand-cobalt text-white shadow-brand-glow hover:brightness-110 focus:ring-brand-cyan',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 h-8',
    md: 'text-sm px-4 py-2.5 h-10',
    lg: 'text-base px-6 py-3.5 h-12 font-semibold',
  };

  return (
    <button className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
};

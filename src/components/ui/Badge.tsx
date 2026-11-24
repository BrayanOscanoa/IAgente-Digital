import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'cyan' | 'violet' | 'cobalt' | 'default';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'cyan',
  ...props
}) => {
  const variants = {
    cyan: 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30',
    violet: 'bg-brand-violet/10 text-violet-300 border-brand-violet/30',
    cobalt: 'bg-brand-cobalt/20 text-blue-300 border-brand-cobalt/40',
    default: 'bg-slate-800 text-slate-300 border-slate-700',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

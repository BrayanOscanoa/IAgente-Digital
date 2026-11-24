import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, glow = false, ...props }) => {
  return (
    <div
      className={cn(
        'glass-card rounded-2xl p-6 transition-all duration-300 hover:border-brand-violet/30 hover:-translate-y-1',
        glow && 'hover:shadow-brand-glow',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

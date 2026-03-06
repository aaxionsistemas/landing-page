import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'relative overflow-hidden text-white font-semibold rounded-lg group focus:outline-none',
    minimal: 'inline-flex items-center justify-center rounded-lg border border-primary-300/60 text-primary-100 hover:border-primary-400 hover:bg-primary-400/10 transition-colors duration-300',
    secondary: 'bg-secondary-500 text-white shadow-secondary hover:bg-secondary-600 focus:ring-secondary-500',
    outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white focus:ring-primary-500',
    ghost: 'text-primary-500 hover:bg-primary-50 focus:ring-primary-500',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2 text-base',
    lg: 'px-6 py-2.5 text-lg',
  };
  
  const gradientBg = 'before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary-500 before:via-blue-500 before:to-secondary-500 before:transition-transform before:duration-[4000ms] before:bg-[length:200%_200%] before:animate-gradient-x before:rounded-lg group-hover:before:scale-105';
  
  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], variant==='primary' && gradientBg, className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}; 
import React from 'react';
import { cn } from '../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = ({ className, variant = 'primary', size = 'md', ...props }: ButtonProps) => {
  const variants = {
    primary: 'bg-[#1a4b8c] text-white hover:bg-[#153a6d] active:bg-[#0f2a50] shadow-md',
    secondary: 'bg-blue-100 text-[#1a4b8c] hover:bg-blue-200 active:bg-blue-300',
    outline: 'border-2 border-[#1a4b8c] text-[#1a4b8c] hover:bg-blue-50',
    ghost: 'text-gray-600 hover:bg-gray-100'
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };
  return (
    <button
      className={cn('inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer', variants[variant], sizes[size], className)}
      {...props}
    />
  );
};
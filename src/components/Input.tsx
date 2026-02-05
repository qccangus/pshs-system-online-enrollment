import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { cn } from '../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({ label, error, ...props }: InputProps) => (
  <div className="w-full space-y-1.5">
    {label && <label className="block text-sm font-semibold text-gray-700 uppercase tracking-tight">{label}</label>}
    <input
      className={cn(
        "flex h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a4b8c] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm",
        error ? "border-red-500 focus:ring-red-500 bg-red-50/30" : "border-gray-300 focus:ring-[#1a4b8c]"
      )}
      {...props}
    />
    {error && (
      <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest flex items-center gap-1 mt-1">
        <ShieldAlert size={12} />
        {error}
      </p>
    )}
  </div>
);
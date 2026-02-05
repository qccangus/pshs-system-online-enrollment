import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Button, Input, ImageWithFallback } from '../components';
import { logo } from '../constants/assets';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
      toast.success('Successfully logged into PSHS Online Enrollment!');
    } else {
      toast.error('Required: Please enter your credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] p-4 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
      >
        <div className="p-8 text-center border-b border-gray-100 bg-gradient-to-b from-blue-50 to-white">
          <div className="flex justify-center mb-6">
            <ImageWithFallback src={logo} alt="PSHS Logo" className="w-20 h-20 md:w-24 md:h-24 object-contain drop-shadow-md" />
          </div>
          <h1 className="text-xl md:text-2xl font-black text-[#1a4b8c] leading-tight uppercase tracking-tight">PSHS Online Enrollment</h1>
          <p className="text-sm md:text-base text-gray-500 mt-2 font-medium uppercase tracking-widest">Philippine Science High School System</p>
        </div>
        
        <form onSubmit={handleLogin} className="p-6 md:p-8 space-y-6">
          <div className="space-y-4">
            <Input 
              label="Email Address" 
              placeholder="Enter your registered email" 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input 
              label="Password" 
              placeholder="Enter your password" 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#1a4b8c] focus:ring-[#1a4b8c] cursor-pointer" />
              <span className="text-gray-600 group-hover:text-gray-900 font-medium">Remember Me</span>
            </label>
            <button type="button" className="text-[#1a4b8c] hover:underline font-bold">Forgot Password?</button>
          </div>

          <Button type="submit" className="w-full py-4 text-lg font-bold uppercase tracking-wide">
            Sign In
          </Button>

          <div className="relative pt-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
              <span className="bg-white px-4 text-gray-400">Secure Access</span>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
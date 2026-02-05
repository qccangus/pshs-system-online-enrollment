import React, { useState } from 'react';
import { 
  ChevronRight, 
  LayoutDashboard, 
  LogOut, 
  Search, 
  Menu,
  User,
  Settings,
  X,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Button, ImageWithFallback, Input } from '../components';
import { cn } from '../utils/cn';
import { Enrollee } from '../types';
import { logo } from '../constants/assets';

interface DashboardProps {
  user: { name: string; email?: string };
  applications: Enrollee[];
  onAction: (type: 'enroll' | 'view', app: Enrollee) => void;
  onLogout: () => void;
}

export const Dashboard = ({ user, applications, onAction, onLogout }: DashboardProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email || 'christian.angus@example.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const displayApp = applications[0];

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    
    if (!profileData.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!profileData.email.trim()) {
      errors.email = 'Email is required';
    }
    
    if (profileData.newPassword) {
      if (!profileData.currentPassword) {
        errors.currentPassword = 'Current password required to change password';
      }
      if (profileData.newPassword.length < 6) {
        errors.newPassword = 'Password must be at least 6 characters';
      }
      if (profileData.newPassword !== profileData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
      }
    }
    
    setProfileErrors(errors);
    
    if (Object.keys(errors).length === 0) {
      // Update user data (in a real app, this would be an API call)
      toast.success('Profile updated successfully!');
      setIsProfileModalOpen(false);
      setProfileData({
        ...profileData,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    }
  };

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-gray-800 flex items-center gap-4 bg-[#1a1c23]">
        <ImageWithFallback src={logo} alt="PSHS" className="w-10 h-10" />
        <div className="flex flex-col">
          <span className="font-black text-white text-lg leading-none tracking-tighter">PSHS</span>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Enrollment System</span>
        </div>
      </div>
      
      <div className="p-6 flex-1 overflow-auto">
        <div className="flex items-center gap-4 mb-10 p-4 bg-gray-800/40 rounded-xl border border-gray-700/50">
          <div className="w-12 h-12 rounded-full bg-[#1a4b8c] flex items-center justify-center text-white font-black text-xl shadow-lg ring-2 ring-blue-400/20">
            {user.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-black text-white">{user.name}</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Parent / Guardian</p>
          </div>
        </div>

        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1a4b8c] text-white transition-all shadow-lg font-bold text-left">
            <LayoutDashboard size={20} />
            <span>Enrollment Dashboard</span>
          </button>
          
          <button 
            onClick={() => setIsProfileModalOpen(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800/60 hover:text-white transition-all font-bold text-gray-400 text-left"
          >
            <Settings size={20} />
            <span>Account Settings</span>
          </button>
          
          <div className="pt-8 mt-8 border-t border-gray-800">
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-900/20 hover:text-red-400 transition-all font-bold text-gray-500 text-left"
            >
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
          </div>
        </nav>
      </div>
      
      <div className="p-6 text-[10px] text-gray-500 font-bold tracking-widest text-center border-t border-gray-800 uppercase">
        VERSION 1.0.0 • © 2026 PSHS
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-[#f4f7f6] overflow-hidden font-sans relative">
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.div 
        className={cn(
          "fixed inset-y-0 left-0 w-72 bg-[#1a1c23] text-gray-300 flex flex-col shadow-2xl z-50 transition-transform duration-300 lg:relative lg:translate-x-0",
          !isSidebarOpen && "-translate-x-full lg:translate-x-0"
        )}
      >
        <SidebarContent />
      </motion.div>

      <div className="flex-1 flex flex-col overflow-hidden w-full">
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-10 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 lg:hidden text-gray-500 hover:bg-gray-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <div className="hidden sm:flex items-center gap-3 text-sm font-bold text-gray-400">
              <span className="hover:text-[#1a4b8c] cursor-pointer transition-colors uppercase tracking-widest text-[11px]">Home</span>
              <ChevronRight size={14} className="text-gray-300" />
              <span className="text-gray-900 uppercase tracking-widest text-[11px]">PSHS Online Enrollment</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-gray-700 uppercase tracking-tighter">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 lg:p-10">
          <div className="max-w-6xl mx-auto space-y-6 lg:space-y-8">
            <div className="flex flex-col gap-2 border-b border-gray-200 pb-6">
              <h2 className="text-2xl lg:text-3xl font-black text-gray-900 tracking-tight uppercase">Enrollee Information</h2>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-4 lg:p-6 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-50/50 gap-4">
                <h3 className="text-sm font-black text-[#1a4b8c] uppercase tracking-widest">Enrollment Record</h3>
                <div className="relative w-full sm:w-auto">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search applicant..." 
                    className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#1a4b8c] font-medium w-full sm:w-64 shadow-inner"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[800px]">
                  <thead>
                    <tr className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-200">
                      <th className="px-6 lg:px-8 py-5">Date Submitted</th>
                      <th className="px-6 lg:px-8 py-5">Applicant Number</th>
                      <th className="px-6 lg:px-8 py-5">Applicant Name</th>
                      <th className="px-6 lg:px-8 py-5">Campus Assignment</th>
                      <th className="px-6 lg:px-8 py-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {displayApp && (
                      <tr className="hover:bg-blue-50/30 transition-all">
                        <td className="px-6 lg:px-8 py-6 text-sm font-bold text-gray-500 italic">{displayApp.date}</td>
                        <td className="px-6 lg:px-8 py-6 text-sm font-black text-gray-900 font-mono tracking-tight">{displayApp.applicantNo}</td>
                        <td className="px-6 lg:px-8 py-6 text-sm font-bold text-gray-700">{displayApp.name}</td>
                        <td className="px-6 lg:px-8 py-6">
                          <div className="flex flex-col">
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-50 text-blue-700 border border-blue-100 shadow-sm w-fit">
                              {displayApp.campus}
                            </span>
                            <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-tighter italic">Status: {displayApp.status}</span>
                          </div>
                        </td>
                        <td className="px-6 lg:px-8 py-6 text-right">
                          {displayApp.canEnroll ? (
                            <Button 
                              size="sm" 
                              onClick={() => onAction('enroll', displayApp)}
                              className="font-black uppercase tracking-tighter px-4 lg:px-6 whitespace-nowrap"
                            >
                              Enroll Now
                            </Button>
                          ) : (
                            <Button variant="outline" size="sm" onClick={() => onAction('view', displayApp)} className="font-bold uppercase tracking-tight whitespace-nowrap">
                              View Details
                            </Button>
                          )}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Profile Settings Modal */}
      <AnimatePresence>
        {isProfileModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsProfileModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1a4b8c] flex items-center justify-center text-white shadow-lg">
                      <User size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">Account Settings</h2>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Update Profile Information</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsProfileModalOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={20} className="text-gray-500" />
                  </button>
                </div>
              </div>

              <form onSubmit={handleProfileSave} className="p-6 space-y-6">
                <div className="space-y-4">
                  <Input
                    label="Full Name"
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    error={profileErrors.name}
                    placeholder="Enter your full name"
                  />
                  
                  <Input
                    label="Email Address"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    error={profileErrors.email}
                    placeholder="Enter your email address"
                  />
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <h3 className="text-sm font-black text-gray-700 uppercase tracking-widest mb-4">Change Password</h3>
                  <div className="space-y-4">
                    <div className="relative">
                      <Input
                        label="Current Password"
                        type={showPasswords.current ? "text" : "password"}
                        value={profileData.currentPassword}
                        onChange={(e) => setProfileData({...profileData, currentPassword: e.target.value})}
                        error={profileErrors.currentPassword}
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasswords({...showPasswords, current: !showPasswords.current})}
                        className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                      >
                        {showPasswords.current ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>

                    <div className="relative">
                      <Input
                        label="New Password"
                        type={showPasswords.new ? "text" : "password"}
                        value={profileData.newPassword}
                        onChange={(e) => setProfileData({...profileData, newPassword: e.target.value})}
                        error={profileErrors.newPassword}
                        placeholder="Enter new password (min 6 characters)"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasswords({...showPasswords, new: !showPasswords.new})}
                        className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                      >
                        {showPasswords.new ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>

                    <div className="relative">
                      <Input
                        label="Confirm New Password"
                        type={showPasswords.confirm ? "text" : "password"}
                        value={profileData.confirmPassword}
                        onChange={(e) => setProfileData({...profileData, confirmPassword: e.target.value})}
                        error={profileErrors.confirmPassword}
                        placeholder="Confirm new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasswords({...showPasswords, confirm: !showPasswords.confirm})}
                        className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                      >
                        {showPasswords.confirm ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsProfileModalOpen(false)}
                    className="w-full sm:w-auto px-6 py-3 font-bold uppercase tracking-widest text-xs"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 font-bold uppercase tracking-widest text-xs shadow-lg"
                  >
                    Save Changes
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
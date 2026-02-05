import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast, Toaster } from 'sonner';
import { Button } from '../components';
import { LoginPage, Dashboard, EnrollmentForm } from '../pages';
import { Enrollee } from '../types';

export default function App() {
  const [view, setView] = useState<'login' | 'dashboard' | 'enrollment' | 'success'>('login');
  const [selectedApplicant, setSelectedApplicant] = useState<Enrollee | null>(null);
  
  const [apps, setApps] = useState<Enrollee[]>([
    {
      id: 1,
      date: '2025-06-20',
      applicantNo: 'NCE-2025-00124',
      examineeNo: 'EXAM-25-883921',
      name: 'ANGUS, CARL CHRISTIAN',
      campus: 'Main Campus',
      status: 'Eligible',
      canEnroll: true
    }
  ]);

  const handleLogin = () => setView('dashboard');
  const handleLogout = () => {
    setView('login');
    setSelectedApplicant(null);
    toast.info('Session ended. Signed out.');
  };
  
  const handleAction = (type: 'enroll' | 'view', app: Enrollee) => {
    if (type === 'enroll') {
      setSelectedApplicant(app);
      setView('enrollment');
    } else {
      toast.info('Viewing record: ' + app.applicantNo);
    }
  };

  const handleEnrollmentComplete = () => {
    setApps(apps.map(a => a.id === selectedApplicant?.id ? { ...a, status: 'For Review', canEnroll: false } : a));
    setView('success');
    toast.success('Enrollment application transmitted successfully!');
  };

  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-blue-100 min-h-screen bg-[#f8f9fa]">
      <Toaster position="top-right" />
      <AnimatePresence mode="wait">
        {view === 'login' && <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><LoginPage onLogin={handleLogin} /></motion.div>}
        {view === 'dashboard' && <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Dashboard user={{ name: 'Christian Angus', email: 'christian.angus@example.com' }} onAction={handleAction} onLogout={handleLogout} applications={apps} /></motion.div>}
        {view === 'enrollment' && selectedApplicant && <motion.div key="enrollment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><EnrollmentForm applicant={selectedApplicant} onBack={() => setView('dashboard')} onComplete={handleEnrollmentComplete} /></motion.div>}
        {view === 'success' && (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="min-h-screen flex items-center justify-center bg-[#f8f9fa] p-4">
            <div className="bg-white rounded-[3rem] shadow-2xl p-10 md:p-20 text-center max-w-2xl w-full space-y-10 border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-3 bg-green-500 shadow-md"></div>
              <div className="flex justify-center"><div className="w-24 h-24 md:w-32 md:h-32 bg-green-50 text-green-500 rounded-[2rem] flex items-center justify-center shadow-inner border border-green-100"><CheckCircle2 size={64} className="md:size-80" /></div></div>
              <div><h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-tight">Official Record Recorded</h2><p className="text-sm md:text-xl text-gray-500 mt-6 font-bold uppercase tracking-widest italic opacity-70">Queue Status: <span className="text-blue-600 font-black">Under Official Review</span></p></div>
              <p className="text-sm md:text-lg text-gray-500 leading-relaxed font-semibold italic">Complete enrollment data for <strong>{selectedApplicant?.name}</strong> has been successfully transmitted to the Registrar of the <strong>{selectedApplicant?.campus}</strong>.</p>
              <div className="pt-6"><Button className="w-full py-5 text-xl font-black uppercase tracking-widest shadow-2xl shadow-blue-900/30 rounded-2xl" onClick={() => setView('dashboard')}>Return to Dashboard</Button></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState } from 'react';
import { 
  User, 
  UserPlus, 
  Upload, 
  CheckCircle,
  FileBadge,
  GraduationCap,
  X,
  Menu,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Button, Input, ImageWithFallback } from '../components';
import { cn } from '../utils/cn';
import { Enrollee } from '../types';
import { logo } from '../constants/assets';

interface EnrollmentFormProps {
  applicant: Enrollee;
  onComplete: () => void;
  onBack: () => void;
}

export const EnrollmentForm = ({ applicant, onComplete, onBack }: EnrollmentFormProps) => {
  const [step, setStep] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<any>({
    // Learner Information Fields
    lrn: '',
    firstName: applicant.name.split(', ')[1]?.trim() || '',
    middleName: '',
    lastName: applicant.name.split(', ')[0]?.trim() || '',
    extName: '',
    sex: '',
    birthdate: '',
    birthdateRegionCode: '',
    email: '',
    mobileNumber: '',
    telephoneNumber: '',
    religionId: '',
    provinceCode: '',
    municipalCode: '',
    barangayCode: '',
    houseNumber: '',
    street: '',
    zipCode: '',
    admissionType: 'NCE',
    examineeNumber: applicant.examineeNo || '',
    
    // Father's Information
    fatherName: '',
    fatherContactNo: '',
    fatherAddress: '',
    fatherEmail: '',
    fatherOccupation: '',
    fatherOfficeAddress: '',
    fatherOfficePhoneNo: '',
    
    // Mother's Information
    motherName: '',
    motherAddress: '',
    motherContactNo: '',
    motherEmail: '',
    motherOccupation: '',
    motherOffice: '',
    motherOfficeAddress: '',
    motherOfficePhoneNo: '',
    
    // Guardian's Information
    guardianName: '',
    relationToStudent: '',
    guardianAddress: '',
    guardianContactNo: '',
    guardianEmail: '',
    guardianOffice: '',
    guardianOfficeAddress: '',
    guardianOfficePhoneNo: ''
  });

  const steps = [
    { id: 1, title: 'Personal Info', icon: <User size={18} />, desc: 'Learner details' },
    { id: 2, title: 'Parent & Guardian', icon: <UserPlus size={18} />, desc: 'Contact & Office' },
    { id: 3, title: 'Requirements', icon: <Upload size={18} />, desc: 'Final Documents' }
  ];

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!formData.lrn) newErrors.lrn = "Required";
      if (!formData.firstName) newErrors.firstName = "Required";
      if (!formData.lastName) newErrors.lastName = "Required";
      if (!formData.sex) newErrors.sex = "Required";
      if (!formData.birthdate) newErrors.birthdate = "Required";
      if (!formData.email) newErrors.email = "Required";
      if (!formData.mobileNumber) newErrors.mobileNumber = "Required";
      if (!formData.provinceCode) newErrors.provinceCode = "Required";
      if (!formData.municipalCode) newErrors.municipalCode = "Required";
      if (!formData.barangayCode) newErrors.barangayCode = "Required";
    }

    if (currentStep === 2) {
      if (!formData.fatherName && !formData.motherName && !formData.guardianName) {
        newErrors.family = "At least one parent or guardian record is required";
      }
    }

    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    if (!isValid) toast.error('Fields must have an input. Please check required sections.');
    return isValid;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(s => s + 1);
      window.scrollTo(0, 0);
    }
  };
  
  const prevStep = () => {
    setStep(s => s - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(3)) {
      onComplete();
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 flex justify-start border-b border-gray-50 bg-gray-50/50 sticky top-0 bg-white z-10">
         <button 
           onClick={onBack}
           className="flex items-center gap-2 px-4 py-2 text-xs font-black text-gray-500 hover:text-red-600 transition-all uppercase tracking-widest group rounded-lg hover:bg-red-50 border border-gray-100"
         >
            <X size={16} className="group-hover:rotate-90 transition-transform" />
            Exit Enrollment
         </button>
      </div>

      <div className="p-6 border-b border-gray-100 flex flex-col items-center">
        <ImageWithFallback src={logo} alt="PSHS" className="w-12 h-12 mb-4 drop-shadow-sm" />
        <h1 className="text-base font-black text-[#1a4b8c] uppercase tracking-tighter text-center leading-none">PSHS Online Enrollment</h1>
        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-2 italic">Official Application Portal</p>
      </div>

      <div className="p-4 flex-1 overflow-auto space-y-4">
         <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 ml-2">Progress Roadmap</p>
            {steps.map((s) => (
              <div 
                key={s.id} 
                className={cn(
                  "flex items-center gap-3 p-3 rounded-2xl transition-all mb-1 cursor-default group",
                  step === s.id ? "bg-blue-50 border border-blue-100 shadow-sm" : step > s.id ? "opacity-100" : "opacity-50"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-xl flex items-center justify-center transition-all shadow-sm",
                  step === s.id ? "bg-[#1a4b8c] text-white" : step > s.id ? "bg-green-500 text-white" : "bg-gray-100 text-gray-400"
                )}>
                  {step > s.id ? <CheckCircle size={16} /> : s.icon}
                </div>
                <div className="flex flex-col">
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-wider",
                    step === s.id ? "text-[#1a4b8c]" : "text-gray-500"
                  )}>{s.title}</span>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">{s.desc}</span>
                </div>
              </div>
            ))}
         </div>

         <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
            <div className="flex flex-col gap-1 text-[10px]">
               <span className="font-black text-gray-400 uppercase tracking-widest">Applicant ID</span>
               <span className="font-black text-gray-900 font-mono italic">{applicant.applicantNo}</span>
            </div>
            <div className="flex flex-col gap-1 text-[10px] pt-2 border-t border-gray-200">
               
            </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f7f6] flex flex-col lg:flex-row font-sans relative">
      <div className="lg:hidden h-14 bg-white border-b border-gray-200 px-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-gray-500"><Menu size={20} /></button>
        <span className="text-xs font-black text-[#1a4b8c] uppercase tracking-widest">Enrollment Step {step}</span>
        <button onClick={onBack} className="p-2 text-gray-500"><X size={20} /></button>
      </div>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />
        )}
      </AnimatePresence>

      <motion.div className={cn("fixed inset-y-0 left-0 w-80 bg-white border-r border-gray-200 flex flex-col shadow-xl z-50 transition-transform duration-300 lg:relative lg:translate-x-0", !isSidebarOpen && "-translate-x-full lg:translate-x-0")}>
        <SidebarContent />
      </motion.div>

      <main className="flex-1 overflow-auto bg-[#f8f9fa] w-full pb-12">
        <div className="max-w-5xl mx-auto py-6 lg:py-12 px-4 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl lg:rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <form onSubmit={handleSubmit} className="divide-y divide-gray-100">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 lg:p-10 space-y-10">
                    <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
                       <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#1a4b8c] shadow-inner">
                          <GraduationCap size={28} />
                       </div>
                       <div>
                          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Learner Information</h2>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Assignment: {applicant.campus}</p>
                       </div>
                    </div>

                    {/* Basic Learner Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <Input label="Learner Reference Number" placeholder="12-digit LRN" value={formData.lrn} onChange={e => setFormData({...formData, lrn: e.target.value})} error={errors.lrn} />
                     <div></div>
                      <div className="hidden lg:block"></div>
                      
                      <Input label="First Name" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} error={errors.firstName} />
                      <Input label="Middle Name" value={formData.middleName} onChange={e => setFormData({...formData, middleName: e.target.value})} />
                      <Input label="Last Name" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} error={errors.lastName} />
                      <Input label="Extension Name" placeholder="Jr., III, etc." value={formData.extName} onChange={e => setFormData({...formData, extName: e.target.value})} />
                      
                      <div className="space-y-1.5">
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-tight">Sex</label>
                        <select 
                          className={cn("flex h-11 w-full rounded-lg border bg-white px-3 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#1a4b8c] shadow-sm", errors.sex ? "border-red-500 bg-red-50/30" : "border-gray-300")}
                          value={formData.sex} 
                          onChange={e => setFormData({...formData, sex: e.target.value})}
                        >
                          <option value="">Select Sex</option>
                          <option value="male">MALE</option>
                          <option value="female">FEMALE</option>
                        </select>
                        {errors.sex && <p className="text-[10px] font-bold text-red-500 uppercase mt-1 italic">{errors.sex}</p>}
                      </div>
                      
                      <Input label="Birthdate" type="date" value={formData.birthdate} onChange={e => setFormData({...formData, birthdate: e.target.value})} error={errors.birthdate} />
                      <Input label="Birthdate Region Code" placeholder="e.g. NCR, IV-A" value={formData.birthdateRegionCode} onChange={e => setFormData({...formData, birthdateRegionCode: e.target.value})} />
                      <Input label="Religion ID" placeholder="Specify religion" value={formData.religionId} onChange={e => setFormData({...formData, religionId: e.target.value})} />
                    </div>

                    {/* Address & Contact Details */}
                    <div className="pt-10 space-y-8 border-t border-gray-100">
                      <h3 className="text-sm font-black text-[#1a4b8c] uppercase tracking-[0.2em] flex items-center gap-3">
                         <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                         Permanent Address & Contact
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Input label="Province Code" value={formData.provinceCode} onChange={e => setFormData({...formData, provinceCode: e.target.value})} error={errors.provinceCode} />
                        <Input label="Municipal Code" value={formData.municipalCode} onChange={e => setFormData({...formData, municipalCode: e.target.value})} error={errors.municipalCode} />
                        <Input label="Barangay Code" value={formData.barangayCode} onChange={e => setFormData({...formData, barangayCode: e.target.value})} error={errors.barangayCode} />
                        <Input label="House Number" value={formData.houseNumber} onChange={e => setFormData({...formData, houseNumber: e.target.value})} />
                        <div className="md:col-span-2">
                          <Input label="Street" value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} />
                        </div>
                        <Input label="Zip Code" value={formData.zipCode} onChange={e => setFormData({...formData, zipCode: e.target.value})} />
                        <Input label="Mobile Number" value={formData.mobileNumber} onChange={e => setFormData({...formData, mobileNumber: e.target.value})} error={errors.mobileNumber} />
                        <Input label="Telephone Number" value={formData.telephoneNumber} onChange={e => setFormData({...formData, telephoneNumber: e.target.value})} />
                        <Input label="Email Address" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} error={errors.email} />
                        
                      </div>
                    </div>

                    <div className="flex justify-end pt-8">
                      <Button type="button" onClick={nextStep} className="w-full sm:w-auto gap-3 px-10 py-4 font-black uppercase tracking-wider text-sm shadow-lg">
                        Proceed to Parent Info
                        <ChevronRight size={20} />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 lg:p-10 space-y-12">
                    <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
                       <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#1a4b8c] shadow-inner">
                          <UserPlus size={28} />
                       </div>
                       <div>
                          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Parent & Guardian</h2>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Step 02 of 03</p>
                       </div>
                    </div>

                    <div className="space-y-12">
                      {/* Father's Detailed Info */}
                      <section className="space-y-8 p-6 rounded-3xl border border-gray-100 bg-gray-50/30">
                        <h3 className="text-sm font-black text-[#1a4b8c] uppercase tracking-widest border-l-4 border-[#1a4b8c] pl-4">Father's Detailed Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Input label="Father Name" value={formData.fatherName} onChange={e => setFormData({...formData, fatherName: e.target.value})} />
                          <Input label="Father Contact No." value={formData.fatherContactNo} onChange={e => setFormData({...formData, fatherContactNo: e.target.value})} />
                          <div className="md:col-span-2"><Input label="Father Address" value={formData.fatherAddress} onChange={e => setFormData({...formData, fatherAddress: e.target.value})} /></div>
                          <Input label="Father Email" type="email" value={formData.fatherEmail} onChange={e => setFormData({...formData, fatherEmail: e.target.value})} />
                          <Input label="Father Occupation" value={formData.fatherOccupation} onChange={e => setFormData({...formData, fatherOccupation: e.target.value})} />
                          <div className="md:col-span-2"><Input label="Father Office Address" value={formData.fatherOfficeAddress} onChange={e => setFormData({...formData, fatherOfficeAddress: e.target.value})} /></div>
                          <Input label="Father Office Phone No." value={formData.fatherOfficePhoneNo} onChange={e => setFormData({...formData, fatherOfficePhoneNo: e.target.value})} />
                        </div>
                      </section>

                      {/* Mother's Detailed Info */}
                      <section className="space-y-8 p-6 rounded-3xl border border-gray-100 bg-gray-50/30">
                        <h3 className="text-sm font-black text-[#1a4b8c] uppercase tracking-widest border-l-4 border-[#1a4b8c] pl-4">Mother's Detailed Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Input label="Mother Name" value={formData.motherName} onChange={e => setFormData({...formData, motherName: e.target.value})} />
                          <Input label="Mother Contact No." value={formData.motherContactNo} onChange={e => setFormData({...formData, motherContactNo: e.target.value})} />
                          <div className="md:col-span-2"><Input label="Mother Address" value={formData.motherAddress} onChange={e => setFormData({...formData, motherAddress: e.target.value})} /></div>
                          <Input label="Mother Email" type="email" value={formData.motherEmail} onChange={e => setFormData({...formData, motherEmail: e.target.value})} />
                          <Input label="Mother Occupation" value={formData.motherOccupation} onChange={e => setFormData({...formData, motherOccupation: e.target.value})} />
                          <Input label="Mother Office (Institution)" value={formData.motherOffice} onChange={e => setFormData({...formData, motherOffice: e.target.value})} />
                          <div className="md:col-span-2"><Input label="Mother Office Address" value={formData.motherOfficeAddress} onChange={e => setFormData({...formData, motherOfficeAddress: e.target.value})} /></div>
                          <Input label="Mother Office Phone No." value={formData.motherOfficePhoneNo} onChange={e => setFormData({...formData, motherOfficePhoneNo: e.target.value})} />
                        </div>
                      </section>

                      {/* Guardian's Detailed Info - Expanded as requested */}
                      <section className="space-y-8 p-6 rounded-3xl border border-blue-100 bg-blue-50/30">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-black text-blue-700 uppercase tracking-widest border-l-4 border-blue-500 pl-4">Guardian's Detailed Information</h3>
                          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-sm italic">Optional Section</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Input label="Guardian Name" value={formData.guardianName} onChange={e => setFormData({...formData, guardianName: e.target.value})} />
                          <Input label="Relation To Student" value={formData.relationToStudent} onChange={e => setFormData({...formData, relationToStudent: e.target.value})} />
                          <div className="md:col-span-2"><Input label="Guardian Address" value={formData.guardianAddress} onChange={e => setFormData({...formData, guardianAddress: e.target.value})} /></div>
                          <Input label="Guardian Contact No." value={formData.guardianContactNo} onChange={e => setFormData({...formData, guardianContactNo: e.target.value})} />
                          <Input label="Guardian Email" type="email" value={formData.guardianEmail} onChange={e => setFormData({...formData, guardianEmail: e.target.value})} />
                          <Input label="Guardian Office" value={formData.guardianOffice} onChange={e => setFormData({...formData, guardianOffice: e.target.value})} />
                          <div className="md:col-span-2"><Input label="Guardian Office Address" value={formData.guardianOfficeAddress} onChange={e => setFormData({...formData, guardianOfficeAddress: e.target.value})} /></div>
                          <Input label="Guardian Office Phone No." value={formData.guardianOfficePhoneNo} onChange={e => setFormData({...formData, guardianOfficePhoneNo: e.target.value})} />
                        </div>
                      </section>
                      
                      {errors.family && (
                        <div className="p-5 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-4 text-red-600 shadow-sm">
                          <div className="bg-white p-2 rounded-lg shadow-inner"><AlertCircle size={24} /></div>
                          <p className="text-sm font-black uppercase tracking-widest leading-none">{errors.family}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between pt-10 border-t border-gray-100 gap-4">
                      <Button type="button" variant="outline" onClick={prevStep} className="px-10 font-black uppercase tracking-widest text-xs py-4 order-2 sm:order-1 border-2">Previous Section</Button>
                      <Button type="button" onClick={nextStep} className="gap-3 px-10 font-black uppercase tracking-widest text-sm py-4 order-1 sm:order-2 shadow-lg">Final Review & Uploads</Button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 lg:p-10 space-y-8 lg:space-y-10">
                    <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
                       <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#1a4b8c] shadow-inner"><Upload size={28} /></div>
                       <div>
                          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Requirement Uploads</h2>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 italic">Submit your student photo and PSA certificate</p>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      {[
                        { name: '1x1 ID STUDENT PHOTO', desc: 'Required field: High-res portrait with white background' },
                        { name: 'PSA BIRTH CERTIFICATE', desc: 'Required field: Digital scan of the original PSA document' },
                      ].map((doc, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row items-center justify-between p-6 lg:p-8 border-2 border-dashed border-gray-200 rounded-3xl hover:border-[#1a4b8c] hover:bg-blue-50/20 transition-all group gap-6">
                          <div className="flex items-center gap-5 w-full">
                            <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-[#1a4b8c] shrink-0 transition-transform group-hover:scale-110"><FileBadge size={28} /></div>
                            <div>
                              <p className="font-black text-gray-900 uppercase tracking-tight text-sm lg:text-base">{doc.name}</p>
                              <p className="text-[10px] lg:text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1 leading-relaxed">{doc.desc}</p>
                            </div>
                          </div>
                          <Button variant="outline" size="md" type="button" className="w-full sm:w-auto font-black uppercase tracking-widest text-xs bg-white py-3 px-6 shadow-sm border-2">Choose File</Button>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between pt-10 border-t border-gray-100 gap-4">
                      <Button type="button" variant="outline" onClick={prevStep} className="px-10 font-black uppercase tracking-widest text-xs py-4 order-2 sm:order-1 border-2">Back to Details</Button>
                      <Button type="submit" className="gap-3 px-10 py-4 bg-green-600 hover:bg-green-700 font-black uppercase tracking-wider text-sm shadow-xl order-1 sm:order-2">Submit Official Enrollment</Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
          
          <p className="text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mt-12 pb-12 italic">
             Philippine Science High School System Online Registration v1.0.0
          </p>
        </div>
      </main>
    </div>
  );
};
import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, GraduationCap, Building2, Upload, Sparkles } from 'lucide-react';
import { User } from '../types';

interface VerificationModalProps {
  currentUser: User;
  onClose: () => void;
  onVerifyStudent: (email: string) => void;
  onVerifyLandlord: (docName: string) => void;
}

export const VerificationModal: React.FC<VerificationModalProps> = ({
  currentUser,
  onClose,
  onVerifyStudent,
  onVerifyLandlord,
}) => {
  const [studentEmail, setStudentEmail] = useState(currentUser.email);
  const [landlordDoc, setLandlordDoc] = useState('Property_Deed_Registry.pdf');
  const [studentDone, setStudentDone] = useState(currentUser.verifiedStudent);
  const [landlordDone, setLandlordDone] = useState(currentUser.verifiedLandlord);

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onVerifyStudent(studentEmail);
    setStudentDone(true);
  };

  const handleLandlordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onVerifyLandlord(landlordDoc);
    setLandlordDone(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto p-6 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-500" />
            <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
              Nestio Trust & Verification
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Student Verification Box */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-rose-500" />
            <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              Student University Verification
            </h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Verify your university email address (.edu, .ac.uk, .edu.au) to unlock the Student Verified Badge on your roommate and rental application profiles.
          </p>

          {studentDone ? (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Student Badge Verified ({currentUser.university || 'Harvard University'})</span>
            </div>
          ) : (
            <form onSubmit={handleStudentSubmit} className="space-y-2">
              <input
                type="email"
                required
                placeholder="your.name@university.edu"
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white bg-white dark:bg-slate-900"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow cursor-pointer"
              >
                Verify University Email
              </button>
            </form>
          )}
        </div>

        {/* Landlord Verification Box */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-amber-500" />
            <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              Landlord & Property Deed Check
            </h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Upload property ownership deed or official ID to earn the Verified Landlord badge.
          </p>

          {landlordDone ? (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Verified Landlord Partner Active</span>
            </div>
          ) : (
            <form onSubmit={handleLandlordSubmit} className="space-y-2">
              <div className="p-3 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-center text-xs text-slate-500 flex items-center justify-center gap-2 cursor-pointer bg-white dark:bg-slate-900">
                <Upload className="w-4 h-4 text-rose-500" />
                <span>Upload Property Registry / ID Document</span>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow cursor-pointer"
              >
                Submit Landlord Documents
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};

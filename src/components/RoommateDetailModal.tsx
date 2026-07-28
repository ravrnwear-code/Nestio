import React from 'react';
import { 
  X, 
  ShieldCheck, 
  GraduationCap, 
  DollarSign, 
  Calendar, 
  Moon, 
  Sun, 
  Sparkles, 
  Heart, 
  MessageSquare, 
  Star, 
  Clock, 
  User, 
  Globe
} from 'lucide-react';
import { RoommateProfile } from '../types';

interface RoommateDetailModalProps {
  roommate: RoommateProfile;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onClose: () => void;
  onStartChat: (roommate: RoommateProfile) => void;
}

export const RoommateDetailModal: React.FC<RoommateDetailModalProps> = ({
  roommate,
  isFavorite,
  onToggleFavorite,
  onClose,
  onStartChat,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 px-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              {roommate.compatibilityScore}% AI Match
            </span>
            {roommate.verifiedStudent && (
              <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Student
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => onToggleFavorite(roommate.id, e)}
              className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                isFavorite
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Main Student Header Card */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-slate-100 dark:from-amber-950/40 dark:via-rose-950/40 dark:to-slate-800 p-5 rounded-2xl border border-amber-200/60 dark:border-amber-900/60">
            <img
              src={roommate.avatar}
              alt={roommate.name}
              className="w-20 h-20 rounded-full object-cover ring-4 ring-amber-400 shadow-md shrink-0"
            />

            <div className="text-center sm:text-left space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                  {roommate.name}
                </h2>
                <span className="text-xs px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700">
                  {roommate.gender}
                </span>
              </div>

              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center sm:justify-start gap-1.5">
                <GraduationCap className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{roommate.major} • {roommate.year}</span>
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {roommate.university}
              </p>
            </div>
          </div>

          {/* Key Roommate Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
              <p className="text-[10px] font-bold uppercase text-slate-400">Monthly Budget</p>
              <p className="text-sm font-extrabold text-rose-600 dark:text-rose-400 mt-0.5">
                ${roommate.budget} / mo
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
              <p className="text-[10px] font-bold uppercase text-slate-400">Sleep Schedule</p>
              <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100 mt-0.5 flex items-center gap-1">
                {roommate.sleepingHabits === 'Early Bird' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-400" />}
                {roommate.sleepingHabits}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
              <p className="text-[10px] font-bold uppercase text-slate-400">Cleanliness</p>
              <div className="flex items-center gap-1 mt-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < roommate.cleanliness ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-700'}`} />
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
              <p className="text-[10px] font-bold uppercase text-slate-400">Move-in Date</p>
              <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                {roommate.moveInDate}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
              <p className="text-[10px] font-bold uppercase text-slate-400">Smoking Pref</p>
              <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                {roommate.smokingPref}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
              <p className="text-[10px] font-bold uppercase text-slate-400">Gender Pref</p>
              <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                {roommate.genderPref}
              </p>
            </div>
          </div>

          {/* Student Bio */}
          <div className="space-y-2">
            <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white">
              About {roommate.name.split(' ')[0]}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
              "{roommate.bio}"
            </p>
          </div>

          {/* Languages & Hobbies */}
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-extrabold uppercase text-slate-400 mb-2 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-rose-500" />
                Languages Spoken
              </h4>
              <div className="flex flex-wrap gap-2">
                {roommate.languages.map((lang) => (
                  <span key={lang} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase text-slate-400 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Hobbies & Interests
              </h4>
              <div className="flex flex-wrap gap-2">
                {roommate.hobbies.map((hobby) => (
                  <span key={hobby} className="px-3 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 text-xs font-bold border border-rose-200/60 dark:border-rose-900/60">
                    #{hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Footer CTA */}
        <div className="p-4 px-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-3 shrink-0">
          <div>
            <span className="text-xs text-slate-400 font-medium">Looking for apartment in</span>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{roommate.university}</p>
          </div>

          <button
            onClick={() => onStartChat(roommate)}
            className="px-6 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs shadow-lg shadow-rose-500/25 transition-all cursor-pointer flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Connect & Chat</span>
          </button>
        </div>

      </div>
    </div>
  );
};

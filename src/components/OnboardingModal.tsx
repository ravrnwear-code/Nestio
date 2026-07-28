import React, { useState } from 'react';
import { Building2, Users, ShieldCheck, ArrowRight, Sparkles, CheckCircle2, MapPin } from 'lucide-react';

interface OnboardingModalProps {
  onClose: () => void;
  onSelectIntent: (tab: string) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose, onSelectIntent }) => {
  const [step, setStep] = useState(0);

  const SLIDES = [
    {
      title: 'Welcome to Nestio',
      subtitle: 'The global student housing & roommate marketplace',
      description: 'Discover verified student apartments, rooms, and compatible roommates near top universities worldwide.',
      icon: <Building2 className="w-12 h-12 text-rose-500" />,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'AI Roommate Compatibility',
      subtitle: 'Never struggle finding a flatmate',
      description: 'Our match algorithm pairs you with students based on budget, university, sleep habits, and cleanliness.',
      icon: <Users className="w-12 h-12 text-amber-500" />,
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Verified Landlords & Safe Housing',
      subtitle: 'Book with complete peace of mind',
      description: 'Schedule virtual tours, direct chat with property hosts, and verify student .edu credentials instantly.',
      icon: <ShieldCheck className="w-12 h-12 text-emerald-500" />,
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const currentSlide = SLIDES[step];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto flex flex-col">
        
        {/* Slide Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img src={currentSlide.image} alt={currentSlide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6 text-white flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md">
              {currentSlide.icon}
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">Nestio Platform</span>
              <h3 className="font-heading font-extrabold text-xl leading-tight">{currentSlide.title}</h3>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <h4 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">
            {currentSlide.subtitle}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {currentSlide.description}
          </p>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {SLIDES.map((_, idx) => (
              <span
                key={idx}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === step ? 'w-6 bg-rose-500' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Action Button */}
          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              onClick={onClose}
              className="text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Skip
            </button>

            {step < SLIDES.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-3 rounded-xl bg-rose-500 text-white font-extrabold text-xs hover:bg-rose-600 transition-all cursor-pointer flex items-center gap-2 shadow-md shadow-rose-500/20"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => {
                  onSelectIntent('explore');
                  onClose();
                }}
                className="px-6 py-3 rounded-xl bg-rose-500 text-white font-extrabold text-xs hover:bg-rose-600 transition-all cursor-pointer flex items-center gap-2 shadow-lg shadow-rose-500/30"
              >
                <span>Get Started</span>
                <Sparkles className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

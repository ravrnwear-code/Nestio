import React, { useState } from 'react';
import { X, Calendar, Clock, FileText, CheckCircle2, Sparkles, Building2, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PropertyListing, User as UserType } from '../types';

interface BookingModalProps {
  property: PropertyListing;
  requestType: 'visit' | 'rental';
  currentUser: UserType;
  onClose: () => void;
  onSubmitBooking: (
    property: PropertyListing,
    requestType: 'visit' | 'rental',
    moveInDate: string,
    leaseMonths: number,
    message: string,
    tourDateTime?: string
  ) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  property,
  requestType,
  currentUser,
  onClose,
  onSubmitBooking,
}) => {
  const [moveInDate, setMoveInDate] = useState(property.availableDate);
  const [leaseMonths, setLeaseMonths] = useState(12);
  const [tourDate, setTourDate] = useState('2026-08-05');
  const [tourTime, setTourTime] = useState('14:00');
  const [message, setMessage] = useState(
    requestType === 'visit'
      ? `Hi ${property.hostName}! I would love to schedule a walkthrough tour of this property.`
      : `Hi ${property.hostName}! I am a verified student at ${currentUser.university || 'university'} looking to rent this property.`
  );
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // fallback if canvas confetti context not present
    }

    const tourCombined = requestType === 'visit' ? `${tourDate} at ${tourTime}` : undefined;
    onSubmitBooking(property, requestType, moveInDate, leaseMonths, message, tourCombined);
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-4 px-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold text-sm">
              {requestType === 'visit' ? <Calendar className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
            </span>
            <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
              {requestType === 'visit' ? 'Schedule Property Tour' : 'Send Rental Application'}
            </h3>
          </div>

          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-500 flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
              Request Sent Successfully!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
              Your request has been delivered to <strong>{property.hostName}</strong>. You can track status updates and message directly in your Nestio Dashboard.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 transition-all shadow-md cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Property Summary Strip */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <img src={property.photos[0]} className="w-12 h-12 rounded-xl object-cover shrink-0" />
              <div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{property.title}</h4>
                <p className="text-[11px] font-extrabold text-rose-600">{property.currency}{property.rent} / month • {property.city}</p>
              </div>
            </div>

            {requestType === 'visit' ? (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-600 dark:text-slate-300">Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={tourDate}
                    onChange={(e) => setTourDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white mt-1"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-600 dark:text-slate-300">Time Slot</label>
                  <input
                    type="time"
                    required
                    value={tourTime}
                    onChange={(e) => setTourTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white mt-1"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-600 dark:text-slate-300">Target Move-in Date</label>
                  <input
                    type="date"
                    required
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white mt-1"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-600 dark:text-slate-300">Lease Duration</label>
                  <select
                    value={leaseMonths}
                    onChange={(e) => setLeaseMonths(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white mt-1 font-bold"
                  >
                    <option value={6}>6 Months (Academic Term)</option>
                    <option value={12}>12 Months (Full Year)</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Note for Landlord</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white mt-1 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs shadow-lg shadow-rose-500/25 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Submit Request to Landlord</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

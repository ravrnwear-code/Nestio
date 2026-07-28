import React from 'react';
import { X, Bell, Sparkles, Calendar, MessageSquare, ShieldCheck, Check } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationDrawerProps {
  notifications: AppNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onNotificationClick: (notif: AppNotification) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  notifications,
  onClose,
  onMarkAllRead,
  onNotificationClick,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-sm h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col p-4 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-rose-500" />
            <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white">
              Notifications
            </h3>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllRead}
              className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              Mark all read
            </button>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto space-y-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                onNotificationClick(n);
                onClose();
              }}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1 ${
                n.read
                  ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800'
                  : 'bg-rose-50/60 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                  {n.type === 'match' && <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
                  {n.type === 'booking' && <Calendar className="w-3.5 h-3.5 text-rose-500" />}
                  {n.type === 'verification' && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />}
                  {n.title}
                </span>
                <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">{n.message}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

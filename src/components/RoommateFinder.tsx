import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Sparkles, 
  Search, 
  Filter, 
  ShieldCheck, 
  Heart, 
  MessageSquare, 
  GraduationCap, 
  Sun, 
  Moon, 
  Star, 
  X,
  PlusCircle
} from 'lucide-react';
import { RoommateProfile, User } from '../types';
import { calculateCompatibilityScore } from '../utils/compatibility';

interface RoommateFinderProps {
  roommates: RoommateProfile[];
  favoriteRoommateIds: string[];
  currentUser: User;
  onToggleFavoriteRoommate: (id: string, e: React.MouseEvent) => void;
  onSelectRoommate: (roommate: RoommateProfile) => void;
  onStartChatWithRoommate: (roommate: RoommateProfile) => void;
  onCreateProfile: () => void;
}

export const RoommateFinder: React.FC<RoommateFinderProps> = ({
  roommates,
  favoriteRoommateIds,
  currentUser,
  onToggleFavoriteRoommate,
  onSelectRoommate,
  onStartChatWithRoommate,
  onCreateProfile,
}) => {
  const [searchUni, setSearchUni] = useState('');
  const [budgetFilter, setBudgetFilter] = useState<number>(1800);
  const [genderFilter, setGenderFilter] = useState<string>('Any');
  const [sleepFilter, setSleepFilter] = useState<string>('Any');
  const [minCleanliness, setMinCleanliness] = useState<number>(1);

  // Compute compatibility scores relative to logged in user or default preferences
  const enrichedRoommates = useMemo(() => {
    const userPref: Partial<RoommateProfile> = {
      budget: 1350,
      sleepingHabits: 'Early Bird',
      cleanliness: 5,
      smokingPref: 'Non-Smoker',
      university: currentUser.university || 'Harvard University',
      hobbies: ['Yoga', 'Indie Rock', 'Study Groups'],
    };

    return roommates.map((r) => {
      const score = calculateCompatibilityScore(userPref, r);
      return { ...r, compatibilityScore: score };
    }).sort((a, b) => (b.compatibilityScore || 0) - (a.compatibilityScore || 0));
  }, [roommates, currentUser]);

  const filteredRoommates = useMemo(() => {
    return enrichedRoommates.filter((r) => {
      const query = searchUni.toLowerCase().trim();
      const matchesUni = !query || r.university.toLowerCase().includes(query) || r.major.toLowerCase().includes(query) || r.name.toLowerCase().includes(query);
      const matchesBudget = r.budget <= budgetFilter;
      const matchesGender = genderFilter === 'Any' || r.genderPref === 'Any' || r.gender === genderFilter;
      const matchesSleep = sleepFilter === 'Any' || r.sleepingHabits === sleepFilter;
      const matchesClean = r.cleanliness >= minCleanliness;

      return matchesUni && matchesBudget && matchesGender && matchesSleep && matchesClean;
    });
  }, [enrichedRoommates, searchUni, budgetFilter, genderFilter, sleepFilter, minCleanliness]);

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-6 sm:p-8 lg:p-10 shadow-xl">
        <div className="absolute -top-12 -right-12 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Roommate Matchmaking</span>
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-tight">
            Find Compatible University Roommates
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Connect with verified students going to your university. Our match engine pairs your sleep schedule, budget, cleanliness, and lifestyle habits.
          </p>

          <button
            onClick={onCreateProfile}
            className="mt-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-extrabold text-xs shadow-md hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create / Edit My Roommate Profile</span>
          </button>
        </div>
      </div>

      {/* Interactive Filters Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* University / Name Search Input */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <Search className="w-4 h-4 text-rose-500 shrink-0" />
            <input
              type="text"
              placeholder="Search university or major..."
              value={searchUni}
              onChange={(e) => setSearchUni(e.target.value)}
              className="w-full text-xs font-semibold bg-transparent focus:outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
            />
            {searchUni && (
              <button onClick={() => setSearchUni('')} className="p-1 text-slate-400">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Gender Pref */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <Users className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
            >
              <option value="Any" className="bg-white dark:bg-slate-900">Gender: Any</option>
              <option value="Female" className="bg-white dark:bg-slate-900">Female Only</option>
              <option value="Male" className="bg-white dark:bg-slate-900">Male Only</option>
            </select>
          </div>

          {/* Sleep Habits */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <Sun className="w-4 h-4 text-amber-500 shrink-0" />
            <select
              value={sleepFilter}
              onChange={(e) => setSleepFilter(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
            >
              <option value="Any" className="bg-white dark:bg-slate-900">Sleep Schedule: Any</option>
              <option value="Early Bird" className="bg-white dark:bg-slate-900">Early Bird</option>
              <option value="Night Owl" className="bg-white dark:bg-slate-900">Night Owl</option>
              <option value="Flexible" className="bg-white dark:bg-slate-900">Flexible</option>
            </select>
          </div>

          {/* Max Budget */}
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <span className="text-xs font-bold text-slate-500">Max Budget:</span>
            <input
              type="range"
              min="500"
              max="2500"
              step="50"
              value={budgetFilter}
              onChange={(e) => setBudgetFilter(Number(e.target.value))}
              className="w-20 accent-rose-500 cursor-pointer"
            />
            <span className="text-xs font-extrabold text-rose-600 dark:text-rose-400">
              ${budgetFilter}
            </span>
          </div>

        </div>
      </div>

      {/* Roommates Grid */}
      {filteredRoommates.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRoommates.map((r) => {
            const isFav = favoriteRoommateIds.includes(r.id);
            return (
              <div
                key={r.id}
                onClick={() => onSelectRoommate(r)}
                className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 p-5 flex flex-col justify-between cursor-pointer space-y-4"
              >
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative shrink-0">
                      <img
                        src={r.avatar}
                        alt={r.name}
                        className="w-14 h-14 rounded-full object-cover ring-2 ring-amber-400 shadow-sm group-hover:scale-105 transition-transform"
                      />
                      {r.verifiedStudent && (
                        <ShieldCheck className="w-4 h-4 text-emerald-500 bg-white dark:bg-slate-900 rounded-full absolute -bottom-1 -right-1" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white group-hover:text-rose-600 transition-colors">
                          {r.name}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {r.university}
                      </p>
                      <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                        {r.major} • {r.year}
                      </p>
                    </div>
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => onToggleFavoriteRoommate(r.id, e)}
                    className={`p-2 rounded-full border transition-all z-10 cursor-pointer ${
                      isFav
                        ? 'bg-rose-500 text-white border-rose-500'
                        : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Compatibility Score Banner */}
                <div className="bg-gradient-to-r from-amber-500/10 to-rose-500/10 dark:from-amber-950/40 dark:to-rose-950/40 p-2.5 rounded-xl border border-amber-300/40 dark:border-amber-800/40 flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    Compatibility Match
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-xs font-extrabold">
                    {r.compatibilityScore}%
                  </span>
                </div>

                {/* Habit Badges */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    {r.sleepingHabits === 'Early Bird' ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-indigo-400" />}
                    <span className="font-semibold truncate">{r.sleepingHabits}</span>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="font-semibold">{r.cleanliness}/5 Clean</span>
                  </div>
                </div>

                {/* Bio Snippet */}
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 italic">
                  "{r.bio}"
                </p>

                {/* Hobbies Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {r.hobbies.slice(0, 3).map((h) => (
                    <span key={h} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                      #{h}
                    </span>
                  ))}
                </div>

                {/* Footer Rent & Connect Button */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Max Budget</span>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                      ${r.budget} <span className="text-[10px] font-normal text-slate-400">/ mo</span>
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onStartChatWithRoommate(r);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Connect</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 space-y-3">
          <Users className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">
            No roommates found matching these preferences
          </h3>
          <p className="text-xs text-slate-500">
            Try broadening your budget range or university search.
          </p>
        </div>
      )}

    </div>
  );
};

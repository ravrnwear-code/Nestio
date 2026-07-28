import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  GraduationCap, 
  Building2, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  X,
  Filter,
  Check
} from 'lucide-react';
import { PropertyListing, RoommateProfile, PropertyCategory } from '../types';
import { PropertyCard } from './PropertyCard';

interface HomeScreenProps {
  properties: PropertyListing[];
  roommates: RoommateProfile[];
  favoritePropertyIds: string[];
  onToggleFavoriteProperty: (id: string, e: React.MouseEvent) => void;
  onSelectProperty: (property: PropertyListing) => void;
  onSelectRoommate: (roommate: RoommateProfile) => void;
  onSwitchTab: (tab: string) => void;
}

const POPULAR_UNIVERSITIES = [
  'All Universities',
  'Harvard University',
  'MIT',
  'New York University (NYU)',
  'Imperial College London',
  'Sorbonne University',
  'University of Sydney',
];

const POPULAR_CITIES = [
  'All Cities',
  'Boston / Cambridge',
  'New York',
  'London',
  'Paris',
  'Sydney',
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  properties,
  roommates,
  favoritePropertyIds,
  onToggleFavoriteProperty,
  onSelectProperty,
  onSelectRoommate,
  onSwitchTab,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedUniversity, setSelectedUniversity] = useState('All Universities');
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState<number>(2500);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  // Filter properties based on controls
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // Text Search query
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery = 
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.city.toLowerCase().includes(query) ||
        p.universityName.toLowerCase().includes(query) ||
        p.address.toLowerCase().includes(query);

      // City filter
      const matchesCity = selectedCity === 'All Cities' || p.city.includes(selectedCity.split(' / ')[0]);

      // University filter
      const matchesUni = selectedUniversity === 'All Universities' || p.universityName.toLowerCase().includes(selectedUniversity.toLowerCase().split(' ')[0]);

      // Category filter
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;

      // Price filter
      const matchesPrice = p.rent <= maxPrice;

      // Verified host filter
      const matchesVerified = !verifiedOnly || p.hostVerified;

      return matchesQuery && matchesCity && matchesUni && matchesCat && matchesPrice && matchesVerified;
    });
  }, [properties, searchQuery, selectedCity, selectedUniversity, selectedCategory, maxPrice, verifiedOnly]);

  const activeFiltersCount = (selectedCity !== 'All Cities' ? 1 : 0) +
    (selectedUniversity !== 'All Universities' ? 1 : 0) +
    (selectedCategory !== 'All' ? 1 : 0) +
    (maxPrice < 2500 ? 1 : 0) +
    (verifiedOnly ? 1 : 0);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCity('All Cities');
    setSelectedUniversity('All Universities');
    setSelectedCategory('All');
    setMaxPrice(2500);
    setVerifiedOnly(false);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-6 sm:p-10 lg:p-12 shadow-2xl">
        {/* Background Decorative Gradient Circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 border border-white/10 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Trusted Student Housing Marketplace</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight">
            Find your student home & <span className="bg-gradient-to-r from-rose-400 via-amber-300 to-amber-400 bg-clip-text text-transparent">ideal roommate</span> worldwide.
          </h1>

          <p className="text-slate-300 text-sm sm:text-base font-normal max-w-2xl">
            Verified student apartments, private rooms, and compatible university flatmates near top global campuses.
          </p>

          {/* Search Box Bar */}
          <div className="pt-2">
            <div className="bg-white dark:bg-slate-800 p-2 sm:p-2.5 rounded-2xl shadow-xl flex flex-col md:flex-row items-stretch md:items-center gap-2 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700">
              
              {/* City / Query Input */}
              <div className="flex-1 flex items-center gap-2 px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700">
                <Search className="w-5 h-5 text-rose-500 shrink-0" />
                <input
                  type="text"
                  placeholder="City, university (e.g. Harvard, London)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm font-semibold bg-transparent border-none focus:outline-none placeholder:text-slate-400 text-slate-900 dark:text-white"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="p-1 text-slate-400 hover:text-slate-600">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* City Selector */}
              <div className="flex items-center gap-2 px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer pr-2"
                >
                  {POPULAR_CITIES.map((c) => (
                    <option key={c} value={c} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* University Selector */}
              <div className="flex items-center gap-2 px-3 py-2">
                <GraduationCap className="w-4 h-4 text-slate-400 shrink-0" />
                <select
                  value={selectedUniversity}
                  onChange={(e) => setSelectedUniversity(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer pr-2"
                >
                  {POPULAR_UNIVERSITIES.map((u) => (
                    <option key={u} value={u} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                      {u}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter Button & Search Action */}
              <div className="flex items-center gap-2 pt-1 md:pt-0">
                <button
                  onClick={() => setShowFilterModal(true)}
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition-colors flex items-center justify-center cursor-pointer relative"
                  aria-label="Open filter options"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  {activeFiltersCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>

                <button 
                  onClick={() => {}}
                  className="flex-1 md:flex-initial px-6 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-md shadow-rose-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 scrollbar-none">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            All Housing ({properties.length})
          </button>

          {(['Apartments', 'Rooms', 'Shared Housing'] as PropertyCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}

          <button
            onClick={() => onSwitchTab('roommates')}
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-amber-500/10 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800 flex items-center gap-1.5 hover:bg-amber-500/20 transition-all cursor-pointer whitespace-nowrap"
          >
            <Users className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Find Roommates ({roommates.length})</span>
          </button>
        </div>

        {activeFiltersCount > 0 && (
          <button
            onClick={resetFilters}
            className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" /> Reset Filters
          </button>
        )}
      </div>

      {/* Recommended Roommates Teaser Strip */}
      <section className="bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-amber-500/10 dark:from-amber-950/30 dark:via-rose-950/30 dark:to-amber-950/30 rounded-3xl p-6 border border-amber-200/50 dark:border-amber-800/40">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white">
                Compatible Student Roommates
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              AI compatibility algorithm matches budget, habits, and university campus
            </p>
          </div>
          <button
            onClick={() => onSwitchTab('roommates')}
            className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
          >
            <span>View All ({roommates.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {roommates.slice(0, 4).map((r) => (
            <div
              key={r.id}
              onClick={() => onSelectRoommate(r)}
              className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-3 group"
            >
              <div className="relative shrink-0">
                <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400" />
                <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 bg-emerald-500 text-white text-[9px] font-extrabold rounded-full shadow">
                  {r.compatibilityScore}%
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate group-hover:text-rose-600 transition-colors">
                    {r.name}
                  </h4>
                  {r.verifiedStudent && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{r.university}</p>
                <p className="text-[10px] font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                  Budget: ${r.budget}/mo
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Property Listings Header & Grid */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
              Available Student Properties
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Showing {filteredProperties.length} verified listings
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSwitchTab('map')}
              className="px-3.5 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs flex items-center gap-1.5 hover:opacity-90 transition-all cursor-pointer shadow-sm"
            >
              <MapPin className="w-3.5 h-3.5 text-rose-400 dark:text-rose-600" />
              <span>Show Map View</span>
            </button>
          </div>
        </div>

        {/* Listings Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((p) => (
              <PropertyCard
                key={p.id}
                property={p}
                isFavorite={favoritePropertyIds.includes(p.id)}
                onToggleFavorite={onToggleFavoriteProperty}
                onSelectProperty={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-500 flex items-center justify-center mx-auto">
              <Building2 className="w-8 h-8" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-800 dark:text-slate-100">
              No housing found matching your criteria
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Try adjusting your max rent budget, city selector, or clear filters to view more student accommodations.
            </p>
            <button
              onClick={resetFilters}
              className="mt-2 px-5 py-2.5 rounded-xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 transition-colors cursor-pointer"
            >
              Reset Search Filters
            </button>
          </div>
        )}
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-rose-500" />
                <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                  Filter Housing
                </h3>
              </div>
              <button
                onClick={() => setShowFilterModal(false)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Max Monthly Budget Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
                    Max Monthly Rent
                  </label>
                  <span className="text-sm font-extrabold text-rose-600 dark:text-rose-400">
                    ${maxPrice} / month
                  </span>
                </div>
                <input
                  type="range"
                  min="400"
                  max="3500"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                  <span>$400</span>
                  <span>$1,800</span>
                  <span>$3,500+</span>
                </div>
              </div>

              {/* Verified Landlord Checkbox */}
              <div 
                onClick={() => setVerifiedOnly(!verifiedOnly)}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">Verified Landlords Only</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Only show listings with verified property deeds & ID</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${verifiedOnly ? 'bg-rose-500 border-rose-500 text-white' : 'border-slate-300 dark:border-slate-600'}`}>
                  {verifiedOnly && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>

              {/* Category selector */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  Property Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['All', 'Apartments', 'Rooms', 'Shared Housing'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat as any)}
                      className={`p-3 rounded-xl text-xs font-bold border text-left transition-colors cursor-pointer ${
                        selectedCategory === cat
                          ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={resetFilters}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowFilterModal(false)}
                className="px-6 py-2.5 rounded-xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 transition-colors cursor-pointer shadow-md shadow-rose-500/20"
              >
                Apply Filters ({filteredProperties.length})
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { Heart, Building2, Users, ArrowRight, Trash2 } from 'lucide-react';
import { PropertyListing, RoommateProfile } from '../types';
import { PropertyCard } from './PropertyCard';

interface FavoritesViewProps {
  properties: PropertyListing[];
  roommates: RoommateProfile[];
  favoritePropertyIds: string[];
  favoriteRoommateIds: string[];
  onToggleFavoriteProperty: (id: string, e: React.MouseEvent) => void;
  onToggleFavoriteRoommate: (id: string, e: React.MouseEvent) => void;
  onSelectProperty: (property: PropertyListing) => void;
  onSelectRoommate: (roommate: RoommateProfile) => void;
  onSwitchTab: (tab: string) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  properties,
  roommates,
  favoritePropertyIds,
  favoriteRoommateIds,
  onToggleFavoriteProperty,
  onToggleFavoriteRoommate,
  onSelectProperty,
  onSelectRoommate,
  onSwitchTab,
}) => {
  const [subTab, setSubTab] = useState<'properties' | 'roommates'>('properties');

  const savedProperties = properties.filter((p) => favoritePropertyIds.includes(p.id));
  const savedRoommates = roommates.filter((r) => favoriteRoommateIds.includes(r.id));

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white flex items-center gap-2">
            <Heart className="w-7 h-7 text-rose-500 fill-rose-500" />
            Saved Favorites
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Access your bookmarked student apartments and saved roommate matches
          </p>
        </div>

        {/* Sub-tabs switch */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setSubTab('properties')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              subTab === 'properties'
                ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Listings ({savedProperties.length})</span>
          </button>

          <button
            onClick={() => setSubTab('roommates')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              subTab === 'roommates'
                ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Roommates ({savedRoommates.length})</span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {subTab === 'properties' ? (
        savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProperties.map((p) => (
              <PropertyCard
                key={p.id}
                property={p}
                isFavorite={true}
                onToggleFavorite={onToggleFavoriteProperty}
                onSelectProperty={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 space-y-3">
            <Building2 className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
            <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">
              No saved property listings yet
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Click the heart icon on any apartment or room card to save it for quick reference later!
            </p>
            <button
              onClick={() => onSwitchTab('explore')}
              className="mt-2 px-5 py-2.5 rounded-xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 transition-colors cursor-pointer"
            >
              Explore Housing
            </button>
          </div>
        )
      ) : (
        savedRoommates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedRoommates.map((r) => (
              <div
                key={r.id}
                onClick={() => onSelectRoommate(r)}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-rose-500" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{r.name}</h4>
                    <p className="text-xs text-slate-500">{r.university}</p>
                    <p className="text-[10px] font-bold text-rose-600 mt-0.5">${r.budget}/mo</p>
                  </div>
                </div>

                <button
                  onClick={(e) => onToggleFavoriteRoommate(r.id, e)}
                  className="p-2 rounded-full hover:bg-rose-50 text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 space-y-3">
            <Users className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
            <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">
              No saved roommate profiles
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Save potential roommates to connect with them when you're ready to search for housing together.
            </p>
            <button
              onClick={() => onSwitchTab('roommates')}
              className="mt-2 px-5 py-2.5 rounded-xl bg-amber-500 text-white font-bold text-xs hover:bg-amber-600 transition-colors cursor-pointer"
            >
              Find Roommates
            </button>
          </div>
        )
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { 
  Heart, 
  Star, 
  MapPin, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  Bed, 
  Bath, 
  Sparkles,
  Calendar,
  Footprints
} from 'lucide-react';
import { PropertyListing } from '../types';

interface PropertyCardProps {
  property: PropertyListing;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onSelectProperty: (property: PropertyListing) => void;
  onQuickBook?: (property: PropertyListing) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isFavorite,
  onToggleFavorite,
  onSelectProperty,
  onQuickBook,
}) => {
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev + 1) % property.photos.length);
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev - 1 + property.photos.length) % property.photos.length);
  };

  return (
    <div 
      onClick={() => onSelectProperty(property)}
      className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col h-full"
    >
      {/* Image Carousel Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={property.photos[currentPhotoIdx] || property.photos[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Gradient Overlay for badges legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => onToggleFavorite(property.id, e)}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all z-10 cursor-pointer ${
            isFavorite
              ? 'bg-rose-500 text-white shadow-md scale-110'
              : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white hover:scale-105'
          }`}
          aria-label="Save listing"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none">
          {property.isFeatured && (
            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider bg-amber-400 text-amber-950 rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-amber-950" />
              Featured
            </span>
          )}
          {property.hostVerified && (
            <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-600/90 text-white backdrop-blur-md rounded-full shadow-md flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              Verified Host
            </span>
          )}
          <span className="px-2.5 py-1 text-[10px] font-semibold bg-slate-900/70 text-white backdrop-blur-md rounded-full">
            {property.category}
          </span>
        </div>

        {/* Photo Carousel Navigation Arrows */}
        {property.photos.length > 1 && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handlePrevPhoto}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 hover:bg-white shadow-md transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextPhoto}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 hover:bg-white shadow-md transition-transform cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Photo Dots */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
              {property.photos.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    idx === currentPhotoIdx ? 'w-4 bg-white shadow' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* University Walk Distance Badge */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs z-10 pointer-events-none">
          <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-medium">
            <Footprints className="w-3.5 h-3.5 text-amber-300" />
            <span>{property.universityWalkTimeMin} min walk to {property.universityName.split(' ')[0]}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col justify-between flex-1 gap-2">
        <div>
          {/* Rating and Location Header */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1 truncate font-medium">
              <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              <span className="truncate">{property.city}</span>
            </div>
            <div className="flex items-center gap-1 font-bold text-slate-800 dark:text-slate-200 shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{property.hostRating.toFixed(1)}</span>
              <span className="text-slate-400 font-normal">({property.ratingsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white line-clamp-1 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors mt-1">
            {property.title}
          </h3>

          {/* Quick Specs */}
          <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 mt-2">
            <span className="flex items-center gap-1 font-medium">
              <Bed className="w-3.5 h-3.5 text-slate-400" />
              {property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="flex items-center gap-1 font-medium">
              <Bath className="w-3.5 h-3.5 text-slate-400" />
              {property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="flex items-center gap-1 font-medium">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Avail {property.availableDate.slice(5)}
            </span>
          </div>
        </div>

        {/* Rent Footer & Quick Book */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                {property.currency}{property.rent}
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">/ month</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Deposit: {property.currency}{property.deposit}</p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProperty(property);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white dark:hover:bg-rose-600 font-bold text-xs transition-colors cursor-pointer"
          >
            View Details
          </button>
        </div>

      </div>
    </div>
  );
};

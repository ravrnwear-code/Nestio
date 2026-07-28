import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  Share2, 
  MapPin, 
  Star, 
  Bed, 
  Bath, 
  Maximize2, 
  Calendar, 
  ShieldCheck, 
  Wifi, 
  Utensils, 
  Car, 
  Shirt, 
  Wind, 
  Dumbbell, 
  Laptop, 
  CheckCircle2, 
  XCircle, 
  MessageSquare, 
  Footprints, 
  Clock, 
  ChevronRight,
  Flame,
  FileText,
  User,
  Sparkles
} from 'lucide-react';
import { PropertyListing, Review } from '../types';

interface PropertyDetailModalProps {
  property: PropertyListing;
  reviews: Review[];
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onClose: () => void;
  onOpenBooking: (property: PropertyListing, type: 'visit' | 'rental') => void;
  onStartChat: (property: PropertyListing) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  reviews,
  isFavorite,
  onToggleFavorite,
  onClose,
  onOpenBooking,
  onStartChat,
}) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const getAmenityIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'wi-fi': return <Wifi className="w-4 h-4 text-rose-500" />;
      case 'kitchen': return <Utensils className="w-4 h-4 text-amber-500" />;
      case 'parking': return <Car className="w-4 h-4 text-blue-500" />;
      case 'laundry': return <Shirt className="w-4 h-4 text-indigo-500" />;
      case 'air conditioning': return <Wind className="w-4 h-4 text-cyan-500" />;
      case 'gym': return <Dumbbell className="w-4 h-4 text-emerald-500" />;
      case 'desk': return <Laptop className="w-4 h-4 text-purple-500" />;
      default: return <Sparkles className="w-4 h-4 text-rose-500" />;
    }
  };

  const propertyReviews = reviews.filter((r) => r.targetId === property.id || r.targetId === property.hostId);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="p-4 px-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              {property.category}
            </span>
            <span className="text-xs text-slate-500 font-medium hidden sm:inline-block">
              Listing ID: #{property.id}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => onToggleFavorite(property.id, e)}
              className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                isFavorite
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label="Save listing"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          
          {/* Main Photo Gallery Grid */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-md">
              <img
                src={property.photos[selectedImageIdx]}
                alt={property.title}
                className="w-full h-full object-cover transition-all duration-300"
              />
            </div>

            {/* Photo Thumbnails */}
            {property.photos.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {property.photos.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      idx === selectedImageIdx ? 'border-rose-500 scale-105 shadow' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Price Header */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="space-y-2">
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-snug">
                {property.title}
              </h1>

              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 font-medium">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{property.address}, {property.city}</span>
              </div>

              {/* Campus Distance Highlight Box */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/80 text-amber-800 dark:text-amber-300 text-xs font-bold">
                <Footprints className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>
                  {property.universityDistanceKm} km ({property.universityWalkTimeMin} min walk) from {property.universityName}
                </span>
              </div>
            </div>

            {/* Rent badge */}
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 shrink-0 text-left md:text-right">
              <div className="text-2xl font-heading font-extrabold text-slate-900 dark:text-white">
                {property.currency}{property.rent}
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400"> / month</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Deposit: {property.currency}{property.deposit} • All utilities estimate
              </p>
            </div>
          </div>

          {/* Quick Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 flex items-center gap-3">
              <Bed className="w-5 h-5 text-rose-500" />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Bedrooms</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{property.bedrooms} Bed</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 flex items-center gap-3">
              <Bath className="w-5 h-5 text-rose-500" />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Bathrooms</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{property.bathrooms} Bath</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 flex items-center gap-3">
              <Maximize2 className="w-5 h-5 text-rose-500" />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Area Size</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{property.sqft} sq ft</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 flex items-center gap-3">
              <Calendar className="w-5 h-5 text-rose-500" />
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Move-in Date</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{property.availableDate}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
              About this Housing
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Amenities Grid */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
              Student Amenities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  {getAmenityIcon(amenity)}
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* House Rules */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
              House Rules & Policies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-semibold">
                {property.rules.smoking ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-500" />
                )}
                <span>Smoking: {property.rules.smoking ? 'Allowed' : 'No Smoking'}</span>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-semibold">
                {property.rules.pets ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-500" />
                )}
                <span>Pets: {property.rules.pets ? 'Pets Allowed' : 'No Pets'}</span>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-semibold">
                {property.rules.guests ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-500" />
                )}
                <span>Overnight Guests: {property.rules.guests ? 'Allowed' : 'Not Allowed'}</span>
              </div>
            </div>
          </div>

          {/* Landlord / Host Card */}
          <div className="bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-rose-500/10 dark:from-rose-950/40 dark:via-slate-800 dark:to-slate-900 p-5 rounded-2xl border border-rose-200/60 dark:border-rose-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={property.hostAvatar}
                alt={property.hostName}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-rose-500"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-heading font-extrabold text-base text-slate-900 dark:text-white">
                    Hosted by {property.hostName}
                  </h4>
                  {property.hostVerified && (
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Certified Nestio Landlord Partner • 100% Response Rate
                </p>
                <div className="flex items-center gap-1 text-xs font-bold text-amber-500 mt-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{property.hostRating.toFixed(1)} rating ({property.ratingsCount} reviews)</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onStartChat(property)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <MessageSquare className="w-4 h-4 text-rose-400 dark:text-rose-600" />
              <span>Chat with Landlord</span>
            </button>
          </div>

          {/* Reviews Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                Student Reviews ({propertyReviews.length})
              </h3>
            </div>

            {propertyReviews.length > 0 ? (
              <div className="space-y-3">
                {propertyReviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img src={rev.authorAvatar} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white">{rev.authorName}</p>
                          <p className="text-[10px] text-slate-400">{rev.createdAt}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 italic">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">
                No reviews yet for this listing. Be the first student to review after staying!
              </p>
            )}
          </div>

        </div>

        {/* Modal Fixed Footer Action Bar */}
        <div className="p-4 px-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="hidden sm:block">
            <div className="text-lg font-heading font-extrabold text-slate-900 dark:text-white">
              {property.currency}{property.rent} <span className="text-xs font-normal text-slate-400">/ mo</span>
            </div>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
              Available from {property.availableDate}
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => onOpenBooking(property, 'visit')}
              className="flex-1 sm:flex-initial px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Schedule Tour
            </button>

            <button
              onClick={() => onOpenBooking(property, 'rental')}
              className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs shadow-lg shadow-rose-500/25 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Apply for Rental</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { PropertyListing } from '../types';
import { 
  Building2, 
  MapPin, 
  Bed, 
  Bath, 
  Star, 
  Footprints, 
  X, 
  SlidersHorizontal,
  Layers,
  Sparkles,
  Heart
} from 'lucide-react';

interface MapViewProps {
  properties: PropertyListing[];
  favoritePropertyIds: string[];
  onToggleFavoriteProperty: (id: string, e: React.MouseEvent) => void;
  onSelectProperty: (property: PropertyListing) => void;
}

export const MapView: React.FC<MapViewProps> = ({
  properties,
  favoritePropertyIds,
  onToggleFavoriteProperty,
  onSelectProperty,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});

  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(properties[0] || null);
  const [selectedCity, setSelectedCity] = useState<string>('All Cities');

  const filteredProperties = properties.filter((p) => 
    selectedCity === 'All Cities' || p.city.includes(selectedCity.split(' / ')[0])
  );

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Leaflet map if not already created
    if (!mapInstanceRef.current) {
      const initialLat = properties[0]?.lat || 42.3744;
      const initialLng = properties[0]?.lng || -71.1232;

      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
      }).setView([initialLat, initialLng], 12);

      L.control.zoom({ position: 'topright' }).addTo(map);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear old markers
    Object.values(markersRef.current).forEach((marker: L.Marker) => marker.remove());
    markersRef.current = {};

    // Add property price markers
    filteredProperties.forEach((prop) => {
      const isSelected = selectedProperty?.id === prop.id;
      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div class="map-price-badge ${isSelected ? 'selected' : ''}">
            ${prop.currency}${prop.rent}
          </div>
        `,
        iconSize: [60, 30],
        iconAnchor: [30, 15],
      });

      const marker = L.marker([prop.lat, prop.lng], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        setSelectedProperty(prop);
        map.panTo([prop.lat, prop.lng], { animate: true, duration: 0.5 });
      });

      markersRef.current[prop.id] = marker;
    });

    // Auto fit bounds if properties exist
    if (filteredProperties.length > 0) {
      const group = L.featureGroup(Object.values(markersRef.current));
      if (group.getBounds().isValid()) {
        map.fitBounds(group.getBounds().pad(0.2));
      }
    }

  }, [filteredProperties, selectedProperty]);

  return (
    <div className="relative w-full h-[calc(100vh-140px)] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col">
      
      {/* Top Floating Filter Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        
        {/* City Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto p-1.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-lg border border-slate-200/80 dark:border-slate-800 pointer-events-auto">
          {['All Cities', 'Boston', 'New York', 'London', 'Paris', 'Sydney'].map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCity === city
                  ? 'bg-rose-500 text-white shadow'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Counter Badge */}
        <div className="px-3 py-1.5 rounded-2xl bg-slate-900/90 text-white backdrop-blur-md text-xs font-bold shadow-lg border border-slate-800 pointer-events-auto flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-rose-400" />
          <span>{filteredProperties.length} Properties on Map</span>
        </div>

      </div>

      {/* Map Element Container */}
      <div ref={mapContainerRef} className="w-full h-full z-10" />

      {/* Selected Property Drawer / Card Overlay */}
      {selectedProperty && (
        <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-20 animate-in slide-in-from-bottom-4 duration-200 pointer-events-auto">
          <div 
            onClick={() => onSelectProperty(selectedProperty)}
            className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden cursor-pointer group hover:border-rose-500/50 transition-all"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
              <img
                src={selectedProperty.photos[0]}
                alt={selectedProperty.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProperty(null);
                }}
                className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-rose-500 text-white text-xs font-extrabold shadow">
                {selectedProperty.currency}{selectedProperty.rent} / month
              </div>
            </div>

            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="truncate">{selectedProperty.city}</span>
                <span className="flex items-center gap-1 font-bold text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {selectedProperty.hostRating.toFixed(1)}
                </span>
              </div>

              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white line-clamp-1 group-hover:text-rose-600 transition-colors">
                {selectedProperty.title}
              </h4>

              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-medium">
                <span className="flex items-center gap-1">
                  <Footprints className="w-3.5 h-3.5 text-amber-500" />
                  {selectedProperty.universityWalkTimeMin} min walk
                </span>
                <span className="text-rose-600 dark:text-rose-400 font-bold">View Listing &rarr;</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

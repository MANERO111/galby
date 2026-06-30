'use client';
import { MapPin } from 'lucide-react';
import React, { useState } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF } from '@react-google-maps/api';

// Sample mock data simulating multiple branches (replicated from your image schema)
const storeLocations = [
  {
    id: 1,
    city: "Casablanca",
    name: "Parapharmacie Jamali Express",
    address: "Résidence 2, 72 Rue Al Fourate, Casablanca 20370",
    phone: "06.65.47.40.87",
    lat: 33.58067,
    lng: -7.641682,
    distance: "3,0 km"
  },
  {
    id: 2,
    city: "Casablanca",
    name: "Parapharmacie Jamali Express",
    address: "Résidence 2, 72 Rue Al Fourate, Casablanca 20370",
    phone: "06.65.47.40.87",
    lat: 33.58067,
    lng: -7.641682,
    distance: "3,0 km"
  },
  {
    id: 3,
    city: "Casablanca",
    name: "Parapharmacie Jamali Express",
    address: "Résidence 2, 72 Rue Al Fourate, Casablanca 20370",
    phone: "06.65.47.40.87",
    lat: 33.58067,
    lng: -7.641682,
    distance: "3,0 km"
  }
];

// Map container style constraints
const containerStyle = {
  width: '100%',
  height: '100%'
};

// Initial position focused on Morocco/Casablanca region
const defaultCenter = {
  lat: 33.580663,
  lng: -7.641573
};

export default function StoreLocator() {
  const [selectedStore, setSelectedStore] = useState(storeLocations[0]);
  const [searchQuery, setSearchQuery] = useState('');

  // Load the Google Maps JavaScript API script
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "" // <--- Replace this with your API key
  });

  const [map, setMap] = React.useState<google.maps.Map | null>(null);

  const onMount = React.useCallback(function callback(mapInstance: google.maps.Map) {
    setMap(mapInstance);
  }, []);

  const onUnmount = React.useCallback(function callback() {
    setMap(null);
  }, []);

  // Center the map view smoothly when a card is clicked
  const handleStoreSelect = (store: typeof storeLocations[0]) => {
    setSelectedStore(store);
    if (map) {
      map.panTo({ lat: store.lat, lng: store.lng });
      map.setZoom(14);
    }
  };

  const handleGeolocate = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        if (map) {
          map.panTo({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          map.setZoom(13);
        }
      });
    }
  };

  return (
    <section className="w-full bg-white px-4 py-12 md:px-12 lg:px-24 font-montserrat text-gray-900 select-none pb-30 md:pb-70">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Titles */}
        {/* MOBILE: eyebrow label hidden (not in the reference screenshot), title centered. Desktop (lg+) untouched. */}
        <span className="hidden lg:inline-block text-xs tracking-widest text-gray-500 uppercase border-b border-gray-400 pb-1 mb-4">
          Points de ventes
        </span>
        <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4 lg:mb-8 uppercase text-center lg:text-left">
          où nous <span className="font-extrabold text-gray-950">Trouver</span>
        </h2>

        {/* Dynamic Split Frame Grid */}
        {/* MOBILE: relative wrapper, the map fills it edge-to-edge and the list/search panel floats absolutely on top with a transparent background, like the reference screenshot. Desktop (lg+) is untouched — it falls back to the original 12-col grid. */}
        <div className="relative h-[500px] lg:h-[650px] lg:grid lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT CONTAINER: LIST AND SEARCH BAR */}
          <div className="absolute max-md:w-[50%] top-3 left-3 right-12 z-10 flex flex-col bg-transparent max-h-[calc(100%-1.5rem)] lg:static lg:top-auto lg:left-auto lg:right-auto lg:max-h-none lg:col-span-4 lg:h-full lg:bg-white">
            
            {/* Search Input Bar Element */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Toutes les villes"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-gray-200 rounded-sm py-3 pl-4 pr-10 text-[8px] md:text-sm focus:outline-none focus:border-gray-400 text-gray-800 shadow-md lg:shadow-none"
              />
              <svg className="absolute right-3 top-3.5 h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Scrollable Location Cards Panel */}
            <div className="flex-grow overflow-y-auto pr-1 space-y-3 [scrollbar-width:none]  custom-scrollbar">
              {storeLocations.map((store) => {
                const isCurrent = selectedStore.id === store.id;
                return (
                  <div
                    key={store.id}
                    onClick={() => handleStoreSelect(store)}
                    className={`cursor-pointer border transition-all duration-200 md:p-5 p-2 rounded-md flex flex-col justify-between relative shadow-md lg:shadow-none ${
                      isCurrent 
                        ? 'bg-[#5C6B73] border-[#5C6B73] text-white' 
                        : 'bg-white/20 md:bg-white border-gray-100 hover:border-gray-300 text-gray-900'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-[8px] md:text-base leading-tight mb-3">
                        {store.city} <span className={isCurrent ? 'text-gray-200 font-normal' : 'text-gray-600 font-normal'}>— {store.name}</span>
                      </h4>
                      
                      {/* Address String */}
                      <div className="flex items-start gap-2 text-[7px] md:text-sm mb-2 opacity-90">
                        <svg className=" h-2 w-2 md:h-4 md:w-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        <span>{store.address}</span>
                      </div>

                      {/* Phone Info Block */}
                      <div className="flex items-center gap-2 text-[7px] md:text-sm opacity-90">
                        <svg className="h-2 w-2 md:h-4 md:w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>{store.phone}</span>
                      </div>
                    </div>

                    {/* Lower Card Trigger Buttons */}
                    <div className="flex justify-between items-center md:mt-5 pt-2 md:border-t border-current border-opacity-10">
                      <button className={`text-[6px] md:text-sm uppercase tracking-wider border  px-3 py-1.5 rounded-sm font-medium ${
                        isCurrent ? 'border-white text-white bg-transparent hover:bg-white hover:text-gray-900' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}>
                        voir sur la carte
                      </button>
                      <span className="text-[7px] md:text-sm opacity-70 font-light">{store.distance}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT CONTAINER: MAP CANVAS CONTAINER */}
          <div className="absolute inset-0 lg:relative lg:inset-auto lg:col-span-8 bg-gray-100 rounded-sm overflow-hidden h-full">
            {isLoaded ? (
              <GoogleMap
                mapContainerStyle={containerStyle}
                center={defaultCenter}
                zoom={12}
                onLoad={onMount}
                onUnmount={onUnmount}
                options={{
                  disableDefaultUI: false,
                  zoomControl: true,
                  streetViewControl: false,
                  mapTypeControl: false,
                }}
              >
                {/* Dynamically plot markers for all locations */}
                {storeLocations.map((store) => (
                  <MarkerF
                    key={store.id}
                    position={{ lat: store.lat, lng: store.lng }}
                    onClick={() => handleStoreSelect(store)}
                    title={store.name}
                  />
                ))}
              </GoogleMap>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">
                Chargement de la carte...
              </div>
            )}

            {/* Float Absolute Geolocation trigger overlay */}
            <button
              onClick={handleGeolocate}
              className="absolute bottom-6 right-6 bg-[#4A5568] hover:bg-[#374151] text-white uppercase  text-[7px] md:text-xs tracking-widest font-bold p-1 md:px-5 md:py-3 rounded shadow-md z-10 flex items-center gap-2 transition-colors duration-150"
            >
                <MapPin className=' w-2 h-2 md:w-4 md:h-4'/>
              Géolocalisez-moi
            </button>
          </div>

        </div>
      </div>
    </section>
  );
} 
import React from 'react';
import { City } from '../types';
import { CITIES } from '../constants';
import { ChevronDown, MapPin } from 'lucide-react';

interface CitySelectorProps {
  selectedCity: City;
  onSelectCity: (city: City) => void;
}

export const CitySelector: React.FC<CitySelectorProps> = ({ selectedCity, onSelectCity }) => {
  return (
    <div className="relative z-20 w-full mb-2 flex justify-center">
      <div className="relative group min-w-[200px]">
        <select
          value={selectedCity.name}
          onChange={(e) => {
            const city = CITIES.find((c) => c.name === e.target.value);
            if (city) onSelectCity(city);
          }}
          className="w-full appearance-none bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 text-white py-3 pl-10 pr-12 rounded-full outline-none transition-all cursor-pointer font-medium text-sm tracking-wide shadow-lg text-center"
        >
          {CITIES.map((city) => (
            <option key={city.name} value={city.name} className="text-black bg-white">
              {city.name}
            </option>
          ))}
        </select>
        
        {/* Icons */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-orange-400">
          <MapPin className="w-4 h-4" />
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40 group-hover:text-white/70 transition-colors">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
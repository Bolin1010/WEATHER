import React from 'react';
import { WeatherData } from '../types';
import { mapWeatherCodeToCondition } from '../services/weatherService';
import { WeatherIcon, HumidityIcon, RainIcon, SunsetIcon, WindIcon } from './Icons';

interface WeatherCardProps {
  weather: WeatherData;
  city: string;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather, city }) => {
  const condition = mapWeatherCodeToCondition(weather.weatherCode);

  // Circular Progress Logic
  const radius = 110;
  const stroke = 3; // Thin elegant stroke
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  // Assume a range of 0 to 40 degrees for the visual gauge
  const maxTemp = 40; 
  const minTemp = 0;
  const currentTemp = Math.max(minTemp, Math.min(weather.temperature, maxTemp));
  const strokeDashoffset = circumference - (currentTemp / (maxTemp - minTemp)) * circumference;

  return (
    <div className="w-full flex flex-col items-center z-10 relative">
      
      {/* Main Temperature Gauge */}
      <div className="relative w-[300px] h-[300px] flex items-center justify-center">
        {/* Background Circle */}
        <div className="absolute inset-0 rounded-full border border-white/5 shadow-[0_0_50px_rgba(255,255,255,0.02)]"></div>
        
        {/* SVG Gauge */}
        <svg 
            height={radius * 2} 
            width={radius * 2} 
            className="transform -rotate-90 drop-shadow-[0_0_8px_rgba(249,115,22,0.3)]"
        >
          {/* Track */}
          <circle
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={stroke}
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Progress */}
          <circle
            stroke="url(#temp-gradient)"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset, transition: "stroke-dashoffset 1.5s ease-out" }}
            strokeLinecap="round"
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <defs>
            <linearGradient id="temp-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fbbf24" /> {/* amber-400 */}
              <stop offset="100%" stopColor="#f97316" /> {/* orange-500 */}
            </linearGradient>
          </defs>
        </svg>

        {/* Inner Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="mb-2 opacity-90">
                <WeatherIcon condition={condition} className="w-16 h-16" />
            </div>
            <div className="flex items-start justify-center ml-4">
                <span className="text-7xl font-light text-white tracking-tighter">{weather.temperature}</span>
                <span className="text-3xl font-thin text-orange-400 mt-2">°</span>
            </div>
            <span className="text-white/40 text-sm font-medium tracking-widest uppercase mt-2">{city}</span>
        </div>
      </div>

      {/* Metrics Widgets */}
      <div className="w-full grid grid-cols-3 gap-4 px-2 mt-4">
        <MetricItem 
            icon={<RainIcon className="w-5 h-5 text-blue-400" />} 
            label="Rain" 
            value={`${weather.precipitationProbability}%`} 
        />
        <MetricItem 
            icon={<HumidityIcon className="w-5 h-5 text-cyan-300" />} 
            label="Humidity" 
            value={`${weather.humidity}%`} 
        />
        <MetricItem 
            icon={<SunsetIcon className="w-5 h-5 text-orange-300" />} 
            label="Sunset" 
            value={weather.sunset} 
        />
      </div>
    </div>
  );
};

const MetricItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
    <div className="flex flex-col items-center justify-center p-4 rounded-[1.5rem] bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-md border border-white/5 transition-all duration-300 group">
        <div className="mb-2 p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
            {icon}
        </div>
        <span className="text-xs text-white/40 font-medium uppercase tracking-wider mb-1">{label}</span>
        <span className="text-lg font-medium text-white/90">{value}</span>
    </div>
);
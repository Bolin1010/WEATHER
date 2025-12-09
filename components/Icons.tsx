import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudFog, 
  HelpCircle,
  Wind,
  Droplets,
  Sunset
} from 'lucide-react';
import { WeatherCondition } from '../types';

export const WeatherIcon: React.FC<{ condition: WeatherCondition; className?: string }> = ({ condition, className }) => {
  const props = { className: className || "w-12 h-12 text-white" };

  switch (condition) {
    case WeatherCondition.Clear:
      return <Sun {...props} className={`${props.className} text-yellow-300`} />;
    case WeatherCondition.Cloudy:
      return <Cloud {...props} className={`${props.className} text-gray-300`} />;
    case WeatherCondition.Rainy:
      return <CloudRain {...props} className={`${props.className} text-blue-300`} />;
    case WeatherCondition.Snowy:
      return <CloudSnow {...props} className={`${props.className} text-white`} />;
    case WeatherCondition.Thunderstorm:
      return <CloudLightning {...props} className={`${props.className} text-purple-300`} />;
    case WeatherCondition.Foggy:
      return <CloudFog {...props} className={`${props.className} text-gray-400`} />;
    default:
      return <HelpCircle {...props} />;
  }
};

export const HumidityIcon = ({ className }: { className?: string }) => <Droplets className={className} />;
export const RainIcon = ({ className }: { className?: string }) => <CloudRain className={className} />;
export const SunsetIcon = ({ className }: { className?: string }) => <Sunset className={className} />;
export const WindIcon = ({ className }: { className?: string }) => <Wind className={className} />;
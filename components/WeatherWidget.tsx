import React from 'react';
import { Cloud, Sun, CloudRain } from 'lucide-react';

interface WeatherProps {
  temp: number;
  condition: 'Sunny' | 'Cloudy' | 'Rainy';
}

export const WeatherWidget: React.FC<WeatherProps> = ({ temp, condition }) => {
  const getIcon = () => {
    switch (condition) {
      case 'Sunny': return <Sun className="w-5 h-5 text-orange-500" />;
      case 'Rainy': return <CloudRain className="w-5 h-5 text-blue-500" />;
      case 'Cloudy': return <Cloud className="w-5 h-5 text-gray-500" />;
      default: return <Sun className="w-5 h-5 text-orange-500" />;
    }
  };

  return (
    <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-stone-600 shadow-sm border border-stone-100">
      {getIcon()}
      <span>{temp}°C</span>
    </div>
  );
};
import React, { useState } from 'react';
import { ITINERARY_DATA } from '../constants';
import { DayCard } from './DayCard';

export const ItineraryView: React.FC = () => {
  const [expandedDay, setExpandedDay] = useState<string>('day1');

  const toggleDay = (id: string) => {
    setExpandedDay(expandedDay === id ? '' : id);
  };

  return (
    <div className="space-y-4 p-4 pb-24 animate-fade-in">
      {ITINERARY_DATA.map((day) => (
        <DayCard 
          key={day.id} 
          day={day} 
          isExpanded={expandedDay === day.id} 
          onToggle={() => toggleDay(day.id)} 
        />
      ))}
      
      <div className="text-center py-8 text-stone-400 text-xs">
        <p>— 行程結束 —</p>
        <p className="mt-1">Have a nice trip to Fukuoka!</p>
      </div>
    </div>
  );
};
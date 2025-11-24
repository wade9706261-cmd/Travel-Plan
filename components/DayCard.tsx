import React, { useState } from 'react';
import { MapPin, Coffee, Camera, Train, Utensils, Bed, ChevronDown, ChevronUp, Sparkles, Navigation } from 'lucide-react';
import { Activity, DaySchedule, ActivityType } from '../types';
import { WeatherWidget } from './WeatherWidget';
import { getTravelInsight } from '../services/geminiService';

interface DayCardProps {
  day: DaySchedule;
  isExpanded: boolean;
  onToggle: () => void;
}

const ActivityIcon = ({ type }: { type: ActivityType }) => {
  switch (type) {
    case ActivityType.FOOD: return <Utensils className="w-4 h-4 text-orange-600" />;
    case ActivityType.TRANSPORT: return <Train className="w-4 h-4 text-blue-600" />;
    case ActivityType.SIGHTSEEING: return <Camera className="w-4 h-4 text-emerald-600" />;
    case ActivityType.SHOPPING: return <Sparkles className="w-4 h-4 text-pink-600" />;
    case ActivityType.ACCOMMODATION: return <Bed className="w-4 h-4 text-indigo-600" />;
    default: return <MapPin className="w-4 h-4 text-stone-600" />;
  }
};

const ActivityItem: React.FC<{ activity: Activity }> = ({ activity }) => {
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleNavigate = () => {
    const query = encodeURIComponent(`${activity.location} Fukuoka`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const handleAskAI = async () => {
    if (aiTip) {
        setAiTip(null); // Toggle off
        return;
    }
    setLoading(true);
    const tip = await getTravelInsight(activity.location, activity.title);
    setAiTip(tip);
    setLoading(false);
  };

  return (
    <div className="relative pl-6 pb-8 border-l-2 border-stone-200 last:border-0 last:pb-0">
      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-stone-300 flex items-center justify-center">
         <div className={`w-2 h-2 rounded-full ${
             activity.type === ActivityType.FOOD ? 'bg-orange-400' :
             activity.type === ActivityType.SIGHTSEEING ? 'bg-emerald-400' :
             'bg-stone-400'
         }`} />
      </div>
      
      <div className="flex flex-col space-y-2">
        <div className="flex justify-between items-start">
           <div>
             <span className="text-xs font-bold text-stone-400 uppercase tracking-wide">{activity.time}</span>
             <h4 className="text-stone-800 font-bold text-lg leading-tight mt-0.5">{activity.title}</h4>
           </div>
           {/* Actions */}
           <div className="flex space-x-2">
               <button 
                onClick={handleNavigate}
                className="p-2 bg-stone-100 rounded-full text-stone-500 hover:bg-blue-50 hover:text-blue-600 transition"
               >
                   <Navigation className="w-4 h-4" />
               </button>
           </div>
        </div>

        {activity.tags && (
          <div className="flex flex-wrap gap-2">
            {activity.tags.map(tag => (
              <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  tag.includes('必') ? 'bg-red-100 text-red-700' : 'bg-stone-100 text-stone-600'
              }`}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <p className="text-sm text-stone-600 leading-relaxed">
          {activity.description}
        </p>

        {/* AI Guide Feature */}
        <div>
            <button 
                onClick={handleAskAI}
                className="flex items-center text-xs text-japan-indigo font-medium mt-1 hover:underline"
            >
                <Sparkles className="w-3 h-3 mr-1" />
                {aiTip ? '收合導遊資訊' : 'AI 導遊介紹'}
            </button>
            
            {loading && <div className="mt-2 text-xs text-stone-400 animate-pulse">正在詢問 AI 導遊...</div>}
            
            {aiTip && (
                <div className="mt-2 p-3 bg-indigo-50/50 rounded-lg text-xs text-indigo-900 border border-indigo-100 leading-relaxed animate-fade-in">
                    {aiTip}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export const DayCard: React.FC<DayCardProps> = ({ day, isExpanded, onToggle }) => {
  return (
    <div className={`bg-white rounded-3xl shadow-sm overflow-hidden transition-all duration-300 border border-stone-100 ${isExpanded ? 'ring-2 ring-stone-200' : ''}`}>
      <div 
        onClick={onToggle}
        className="p-5 flex items-center justify-between cursor-pointer bg-white"
      >
        <div className="flex items-center space-x-4">
          <div className="flex flex-col items-center justify-center bg-stone-100 w-12 h-12 rounded-2xl text-stone-800">
             <span className="text-xs font-bold uppercase">{day.date.split('月')[0]}月</span>
             <span className="text-xl font-bold font-serif">{day.date.split('月')[1].replace('日','')}</span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
                 <h3 className="font-bold text-stone-800 text-lg">{day.title}</h3>
                 <span className="text-xs text-stone-400 font-medium">({day.dayOfWeek})</span>
            </div>
            {day.weather && (
                 <div className="mt-1">
                     <WeatherWidget temp={day.weather.temp} condition={day.weather.condition} />
                 </div>
            )}
          </div>
        </div>
        <div>
            {isExpanded ? <ChevronUp className="text-stone-300" /> : <ChevronDown className="text-stone-300" />}
        </div>
      </div>

      {isExpanded && (
        <div className="px-5 pb-6 pt-2 animate-fade-in bg-white">
          <div className="mt-4">
            {day.activities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
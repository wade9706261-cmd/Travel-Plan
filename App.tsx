import React, { useState } from 'react';
import { Map, Briefcase, User } from 'lucide-react';
import { ItineraryView } from './components/ItineraryView';
import { ToolsView } from './components/ToolsView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'tools'>('itinerary');

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-stone-200">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md px-6 py-4 border-b border-stone-100 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-serif font-bold text-japan-indigo">福岡一人旅</h1>
          <p className="text-xs text-stone-500 tracking-wider mt-0.5">2025.06.01 - 06.08</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-japan-red/10 flex items-center justify-center text-japan-red font-bold text-xs">
           福
        </div>
      </header>

      {/* Main Content Area */}
      <main className="min-h-[calc(100vh-140px)]">
        {activeTab === 'itinerary' ? <ItineraryView /> : <ToolsView />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-lg border-t border-stone-100 px-6 py-2 pb-safe z-50">
        <div className="flex justify-around items-center h-16">
          <button 
            onClick={() => setActiveTab('itinerary')}
            className={`flex flex-col items-center space-y-1 w-16 transition-all duration-300 ${activeTab === 'itinerary' ? 'text-japan-indigo scale-105' : 'text-stone-400'}`}
          >
            <div className={`p-2 rounded-xl ${activeTab === 'itinerary' ? 'bg-indigo-50' : 'bg-transparent'}`}>
               <Map className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-medium">行程</span>
          </button>

          <button 
            onClick={() => setActiveTab('tools')}
            className={`flex flex-col items-center space-y-1 w-16 transition-all duration-300 ${activeTab === 'tools' ? 'text-japan-indigo scale-105' : 'text-stone-400'}`}
          >
            <div className={`p-2 rounded-xl ${activeTab === 'tools' ? 'bg-indigo-50' : 'bg-transparent'}`}>
               <Briefcase className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-medium">工具</span>
          </button>
        </div>
      </nav>
      
      {/* Safe Area Spacer for iOS Home Indicator */}
      <div className="h-6 bg-white max-w-md mx-auto"></div>
    </div>
  );
};

export default App;
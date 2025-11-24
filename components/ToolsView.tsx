import React from 'react';
import { Plane, Hotel, Phone, AlertCircle, Copy } from 'lucide-react';
import { FLIGHT_INFO, ACCOMMODATION_INFO, EMERGENCY_CONTACTS } from '../constants';
import { ExpenseTracker } from './ExpenseTracker';

export const ToolsView: React.FC = () => {
  return (
    <div className="p-4 space-y-8 animate-fade-in pb-24">
      
      {/* Flight Section */}
      <section>
        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-3">航班資訊</h3>
        <div className="grid gap-3">
          {FLIGHT_INFO.map((flight, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border-l-4 border-japan-indigo relative overflow-hidden">
               <div className="absolute right-[-10px] top-[-10px] opacity-5 transform rotate-12">
                 <Plane size={100} />
               </div>
               <div className="flex justify-between items-start relative z-10">
                 <div>
                   <span className="text-xs font-bold text-japan-red bg-red-50 px-2 py-0.5 rounded">{flight.type === 'DEPARTURE' ? '去程' : '回程'}</span>
                   <div className="mt-2 text-2xl font-bold text-stone-800">{flight.date}</div>
                   <div className="text-stone-600">{flight.time}</div>
                 </div>
                 <div className="text-right">
                   <div className="text-sm font-medium text-stone-500">目的地</div>
                   <div className="text-lg font-bold text-japan-indigo">{flight.airport}</div>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hotel Section */}
      <section>
        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-3">住宿資訊</h3>
        <div className="bg-white p-5 rounded-2xl shadow-sm flex items-start space-x-4">
          <div className="p-3 bg-indigo-50 rounded-xl text-japan-indigo">
            <Hotel className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-stone-800 text-lg">{ACCOMMODATION_INFO.name}</h4>
            <p className="text-stone-500 text-sm mt-1">{ACCOMMODATION_INFO.address}</p>
            <div className="flex mt-3 space-x-4 text-xs text-stone-400">
               <span>In: {ACCOMMODATION_INFO.checkIn}</span>
               <span>Out: {ACCOMMODATION_INFO.checkOut}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section>
        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-3">緊急聯絡</h3>
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-stone-100">
          {EMERGENCY_CONTACTS.map((contact, idx) => (
            <div key={idx} className="p-4 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <span className="font-medium text-stone-700">{contact.name}</span>
              </div>
              <a href={`tel:${contact.number}`} className="flex items-center space-x-2 bg-stone-100 px-3 py-1.5 rounded-lg text-stone-600 text-sm active:bg-stone-200">
                <Phone className="w-4 h-4" />
                <span>{contact.number}</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Budget Section */}
      <section>
         <ExpenseTracker />
      </section>

    </div>
  );
};
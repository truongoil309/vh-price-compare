"use client";
import { useState, useRef, useEffect } from 'react';

export default function RouteSelector({ routes, selectedPoi, onSelectPoi, selectedPicName }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Default text
  const defaultText = selectedPicName === 'Tất cả PIC' ? 'Tất cả điểm POI' : `Tất cả POI của ${selectedPicName}`;
  const selectedRoute = routes.find(r => r.id === selectedPoi);
  const displayText = selectedRoute ? `${selectedRoute.from} → ${selectedRoute.to}` : defaultText;

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <div className="flex-1 min-w-[280px] relative" ref={dropdownRef}>
        <div 
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full bg-white rounded-xl border flex items-center px-4 py-3 shadow-sm transition-colors cursor-pointer group ${isOpen ? 'border-cyan-400 ring-2 ring-cyan-50' : 'border-gray-200 hover:border-cyan-300'}`}
        >
          <span className="text-gray-400 mr-2 group-hover:text-cyan-500 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
          </span>
          <div className="flex-1 text-gray-700 font-medium truncate">
            {displayText}
          </div>
          <span className="text-gray-400 ml-2">
            <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </span>
        </div>

        {isOpen && (
          <div className="absolute z-20 w-full mt-1 bg-white border border-cyan-500 rounded-xl shadow-lg max-h-80 overflow-y-auto">
            <div 
              className={`px-4 py-2.5 cursor-pointer hover:bg-cyan-50 border-b border-gray-100 ${!selectedPoi ? 'bg-cyan-500 text-white hover:bg-cyan-600' : 'text-gray-700 font-medium'}`}
              onClick={() => { onSelectPoi('all'); setIsOpen(false); }}
            >
              <span className="mr-2">✈️</span> {defaultText}
            </div>
            {routes.map(route => (
              <div 
                key={route.id}
                className={`px-4 py-2.5 cursor-pointer hover:bg-slate-50 border-b border-gray-50 text-sm truncate ${selectedPoi === route.id ? 'bg-cyan-50 text-cyan-600 font-medium' : 'text-gray-600'}`}
                onClick={() => { onSelectPoi(route.id); setIsOpen(false); }}
              >
                {route.from} → {route.to} ({route.distance})
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="flex bg-white rounded-xl p-1.5 shadow-sm border border-gray-200">
        <button className="px-6 py-2 rounded-lg bg-cyan-400 text-white font-medium flex items-center gap-2 shadow-sm">
          <span className="text-lg">🚙</span> 4 chỗ
        </button>
        <button className="px-6 py-2 rounded-lg text-gray-500 font-medium hover:bg-slate-50 flex items-center gap-2 transition-colors">
          <span className="text-lg">🚐</span> 7 chỗ
        </button>
        <button className="px-6 py-2 rounded-lg text-gray-500 font-medium hover:bg-slate-50 flex items-center gap-2 transition-colors">
          <span className="text-lg">🛵</span> Xe máy
        </button>
      </div>
    </div>
  );
}

import React from 'react';
import { AppMode } from '../types';

interface NavigationProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentMode, onModeChange }) => {
  const navItems = [
    { mode: AppMode.HOME, label: 'Pizza & Home', icon: 'local_pizza' },
    { mode: AppMode.CHAT, label: 'AI Chat', icon: 'chat' },
    { mode: AppMode.IMAGE, label: 'Vision Analysis', icon: 'image_search' },
    { mode: AppMode.TTS, label: 'Speech Gen', icon: 'record_voice_over' },
  ];

  return (
    <nav className="flex md:flex-col bg-gray-800 border-r border-gray-700 w-full md:w-20 lg:w-64 md:h-full shrink-0 overflow-hidden">
      <div className="hidden md:flex items-center justify-center h-16 border-b border-gray-700">
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Gemini
        </span>
      </div>
      
      <div className="flex md:flex-col w-full overflow-x-auto md:overflow-x-visible p-2 md:p-4 gap-2">
        {navItems.map((item) => (
          <button
            key={item.mode}
            onClick={() => onModeChange(item.mode)}
            className={`flex flex-col md:flex-row items-center md:justify-start p-3 rounded-lg transition-all duration-200 min-w-[80px] md:w-full gap-3
              ${currentMode === item.mode 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                : 'text-gray-400 hover:bg-gray-700 hover:text-gray-100'
              }`}
          >
            <span className="material-icons text-2xl">{item.icon}</span>
            <span className="text-xs md:text-sm font-medium whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </div>
      
      <div className="hidden md:flex mt-auto p-4 border-t border-gray-700">
        <div className="text-xs text-gray-500">
          Powered by Google Gemini 3 Pro & 2.5 Flash
        </div>
      </div>
    </nav>
  );
};
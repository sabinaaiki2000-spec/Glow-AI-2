
import React from 'react';
import { Sparkles, User, Diamond } from 'lucide-react';
import { UserTier } from '../types';

interface HeaderProps {
  userTier: UserTier;
  onUpgrade: () => void;
  onReset: () => void;
  isDark?: boolean;
}

const Header: React.FC<HeaderProps> = ({ userTier, onUpgrade, onReset, isDark }) => {
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 h-16 px-6 flex items-center justify-between border-b 
      ${isDark ? 'bg-[#050510]/70 border-white/10 text-white backdrop-blur-md' : 'bg-white/70 border-pink-100 text-gray-800 backdrop-blur-md'}`}>
      <div 
        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        onClick={onReset}
      >
        <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-pink-200">
          <Sparkles size={18} />
        </div>
        <span className="font-serif text-xl font-bold tracking-tight">Glow AI</span>
      </div>
      
      <div className="flex items-center gap-4">
        {userTier === UserTier.FREE && (
          <button 
            onClick={onUpgrade}
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-md hover:scale-105 transition-all"
          >
            <Diamond size={14} />
            Upgrade
          </button>
        )}
        <div className="flex items-center gap-2 text-sm font-medium">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isDark ? 'bg-white/10 text-white/50' : 'bg-gray-100 text-gray-400'}`}>
            <User size={18} />
          </div>
          <span className={`hidden sm:inline ${isDark ? 'text-gray-300' : 'text-gray-500'}`}>
            {userTier === UserTier.PREMIUM ? 'Premium' : 'Free'}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;

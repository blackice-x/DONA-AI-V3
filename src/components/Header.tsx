import React from 'react';
import { Brain, Zap, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/5 z-40">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="relative w-8 h-8 sm:w-10 sm:h-10">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-spin" style={{ animationDuration: '3s' }}></div>
              <div className="absolute inset-0.5 bg-black rounded-full flex items-center justify-center">
                <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-white animate-pulse" />
              </div>
              <div className="absolute -top-1 -right-1">
                <Zap className="w-3 h-3 text-yellow-400 animate-bounce" />
              </div>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-transparent bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text tracking-wider animate-pulse" style={{ fontFamily: 'Orbitron, monospace' }}>DONA</h1>
              <p className="text-xs text-white/50 font-light hidden sm:block">AI Platform</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="px-2 py-1 sm:px-3 sm:py-1.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-full text-green-300 text-xs font-medium animate-pulse">
              ✨ Lifetime Free
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
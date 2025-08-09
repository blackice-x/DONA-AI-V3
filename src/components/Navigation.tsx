import React from 'react';
import { Home, MessageCircle, Image, Video, Code, FileText, Shield } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'chat', icon: MessageCircle, label: 'Chat AI' },
    { id: 'image', icon: Image, label: 'Image' },
    { id: 'video', icon: Video, label: 'Video' },
    { id: 'code', icon: Code, label: 'Code' },
    { id: 'summarize', icon: FileText, label: 'Summarize' },
    { id: 'terms', icon: Shield, label: 'Terms' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-lg border-t border-white/10 z-50">
      <div className="flex justify-around items-center py-1.5 sm:py-2 px-2 sm:px-4 max-w-6xl mx-auto overflow-x-auto">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center p-2 sm:p-3 rounded-2xl transition-all duration-300 hover:scale-110 min-w-0 flex-shrink-0 ${
              activeTab === id
                ? 'bg-gradient-to-t from-purple-500/20 to-blue-500/20 text-white shadow-lg shadow-purple-500/20 border border-purple-400/30'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            <Icon size={16} className="sm:w-5 sm:h-5 mb-0.5 sm:mb-1" />
            <span className="text-xs font-medium truncate">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
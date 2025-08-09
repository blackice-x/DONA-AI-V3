import React from 'react';
import { MessageCircle, Image, Video, Code, FileText, Sparkles, Zap, Brain } from 'lucide-react';

interface HomePageProps {
  onTabChange: (tab: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onTabChange }) => {
  const features = [
    {
      id: 'chat',
      icon: MessageCircle,
      title: 'Chat AI',
      description: 'Intelligent conversations with advanced AI models',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      id: 'image',
      icon: Image,
      title: 'Image Generation',
      description: 'Create stunning visuals from text descriptions',
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      id: 'video',
      icon: Video,
      title: 'Video Creation',
      description: 'Generate dynamic videos from your prompts',
      gradient: 'from-red-500 to-red-600',
    },
    {
      id: 'code',
      icon: Code,
      title: 'Code Assistant',
      description: 'Write, debug, and explain code in any language',
      gradient: 'from-green-500 to-green-600',
    },
    {
      id: 'summarize',
      icon: FileText,
      title: 'Smart Summarizer',
      description: 'Extract key insights from any text content',
      gradient: 'from-yellow-500 to-yellow-600',
    },
  ];

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-20 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-400/30 px-4 py-2 rounded-full mb-6 animate-pulse">
            <Brain className="w-4 h-4 text-purple-300" />
            <span className="text-white/90 text-sm font-medium">Powered by Advanced AI Models</span>
            <Zap className="w-4 h-4 text-blue-300" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-4 sm:mb-6 tracking-wider leading-tight" style={{ fontFamily: 'Orbitron, monospace' }}>
            Welcome to
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
              {' '}DONA
            </span>
          </h1>
          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed px-4">
            Advanced AI platform for conversations, image generation, video creation, coding, and summarization.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {features.map(({ id, icon: Icon, title, description, gradient }) => (
            <div
              key={id}
              onClick={() => onTabChange(id)}
              className="group bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-4 sm:p-6 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/15 hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-purple-500/10 hover:border-purple-400/30"
            >
              <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r ${gradient} rounded-2xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">{title}</h3>
              <p className="text-white/60 leading-relaxed text-sm sm:text-base">{description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-purple-400/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text mb-2">10K+</div>
            <div className="text-white/60 text-sm sm:text-base">Generated Images</div>
          </div>
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-purple-400/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text mb-2">5K+</div>
            <div className="text-white/60 text-sm sm:text-base">Code Solutions</div>
          </div>
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-purple-400/30 transition-colors">
            <div className="text-2xl sm:text-3xl font-black text-transparent bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text mb-2">50K+</div>
            <div className="text-white/60 text-sm sm:text-base">AI Conversations</div>
          </div>
        </div>
        
        {/* Development Status */}
        <div className="mt-8 sm:mt-12 text-center">
          <div className="inline-flex items-center space-x-2 bg-yellow-500/10 border border-yellow-400/30 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="text-yellow-300 text-sm font-medium">AI models currently in development - Please be patient for future updates</span>
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
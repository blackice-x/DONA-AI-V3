import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import HomePage from './components/pages/HomePage';
import ChatPage from './components/pages/ChatPage';
import ImagePage from './components/pages/ImagePage';
import VideoPage from './components/pages/VideoPage';
import CodePage from './components/pages/CodePage';
import SummarizePage from './components/pages/SummarizePage';
import TermsPage from './components/pages/TermsPage';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage onTabChange={setActiveTab} />;
      case 'chat':
        return <ChatPage />;
      case 'image':
        return <ImagePage />;
      case 'video':
        return <VideoPage />;
      case 'code':
        return <CodePage />;
      case 'summarize':
        return <SummarizePage />;
      case 'terms':
        return <TermsPage />;
      default:
        return <HomePage onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Header />
      <main className="transition-all duration-300 ease-in-out">
        {renderPage()}
      </main>
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
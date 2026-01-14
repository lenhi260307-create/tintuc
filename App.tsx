
import React, { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomeView from './components/HomeView';
import ArticleDetailView from './components/ArticleDetailView';
import LoginModal from './components/LoginModal';
import InfoModal from './components/InfoModal';
import { ViewType } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleArticleClick = (id: string) => {
    setCurrentView('detail');
  };

  const handleBack = () => {
    setCurrentView('home');
  };

  const toggleLogin = () => setIsLoginOpen(!isLoginOpen);
  const toggleInfo = () => setIsInfoOpen(!isInfoOpen);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-100 max-w-screen-md mx-auto relative shadow-2xl overflow-x-hidden">
      {/* Dynamic Header */}
      <Header 
        onAvatarClick={toggleLogin}
        onInfoClick={toggleInfo}
        showBack={currentView === 'detail'}
        onBack={handleBack}
        title={currentView === 'detail' ? "Chi tiết tin tức" : undefined}
        isLoggedIn={isLoggedIn}
      />

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto bg-white">
        {currentView === 'home' ? (
          <HomeView onArticleClick={handleArticleClick} />
        ) : (
          <ArticleDetailView />
        )}
      </main>

      {/* Persistent Bottom Nav (Only on Home) */}
      {currentView === 'home' && <BottomNav />}

      {/* Login Popup */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />

      {/* User Info Popup */}
      <InfoModal 
        isOpen={isInfoOpen} 
        onClose={() => setIsInfoOpen(false)} 
      />
    </div>
  );
};

export default App;

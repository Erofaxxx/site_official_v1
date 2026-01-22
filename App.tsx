import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Solution } from './components/Solution';
import { About } from './components/About';
import { CaseSimulation } from './components/CaseSimulation';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';
import { PrivacyPage } from './components/PrivacyPage';
import { TermsPage } from './components/TermsPage';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Use a safe initializer for currentPath
  const [currentPath, setCurrentPath] = useState(() => {
    try {
      return window.location.pathname;
    } catch {
      return '/';
    }
  });

  useEffect(() => {
    const handlePopState = () => {
      try {
        setCurrentPath(window.location.pathname);
      } catch {
        setCurrentPath('/');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const navigate = (path: string) => {
    try {
      window.history.pushState({}, '', path);
    } catch (e) {
      // In sandboxed environments (like some previews), pushState might be blocked.
      // We catch the error and proceed with state update to ensure navigation still works visually.
      console.warn("History API restricted, proceeding with in-memory navigation.");
    }
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  // Handle routing based on currentPath
  // We check for exact match or if it ends with the path to handle potential base paths
  const isPrivacy = currentPath === '/privacy' || currentPath.endsWith('/privacy');
  const isTerms = currentPath === '/terms' || currentPath.endsWith('/terms');

  if (isPrivacy) {
    return <PrivacyPage onGoBack={() => navigate('/')} />;
  }

  if (isTerms) {
    return <TermsPage onGoBack={() => navigate('/')} />;
  }

  // Main Landing Page
  return (
    <div className="min-h-screen bg-white">
      <Header onOpenModal={openModal} onNavigate={navigate} />
      
      <main>
        <Hero onOpenModal={openModal} onNavigate={navigate} />
        <Solution />
        <About />
        <CaseSimulation />
      </main>

      <Footer onOpenModal={openModal} onNavigate={navigate} />
      
      <Modal isOpen={isModalOpen} onClose={closeModal} onNavigate={navigate} />
    </div>
  );
}

export default App;
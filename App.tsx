
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import PortfolioPage from './components/PortfolioPage';
import ServicesPage from './components/ServicesPage';
import AboutPage from './components/AboutPage';
import TestimonialsPage from './components/TestimonialsPage';
import BlogPage from './components/BlogPage';
import ContactPage from './components/ContactPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };
  
  useEffect(() => {
    // On component mount, handle potential hash routing for direct links
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const pageKey = Object.keys(Page).find(key => key.toLowerCase() === hash.toLowerCase());
      if (pageKey) {
        setCurrentPage(Page[pageKey as keyof typeof Page]);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);


  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage navigateTo={navigateTo} />;
      case Page.Portfolio:
        return <PortfolioPage />;
      case Page.Services:
        return <ServicesPage />;
      case Page.About:
        return <AboutPage />;
      case Page.Testimonials:
        return <TestimonialsPage />;
      case Page.Blog:
        return <BlogPage />;
      case Page.Contact:
        return <ContactPage />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="bg-brand-background min-h-screen font-body text-brand-text">
      <Header currentPage={currentPage} navigateTo={navigateTo} />
      <main className="pt-20">
        {renderPage()}
      </main>
      <Footer navigateTo={navigateTo} />
    </div>
  );
};

export default App;

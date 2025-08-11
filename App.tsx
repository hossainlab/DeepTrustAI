
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Footer } from './components/Footer';
import AppPage from './pages/AppPage';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const onLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    // Listen for browser back/forward navigation
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  // Handles client-side navigation for all `<a>` tags passed from the Header.
  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href && href !== currentPath) {
      // Update the URL in the browser's history
      window.history.pushState({}, '', href);
      // Update the state to re-render the correct page
      setCurrentPath(href);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      {currentPath === '/app' ? <AppPage /> : <Home onNavigate={handleNavigate} />}
      <Footer />
    </div>
  );
}

export default App;

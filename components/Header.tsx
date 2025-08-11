
import React from 'react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {

  const getLinkClasses = (path: string) => {
    const baseClasses = "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200";
    const activeClasses = "bg-gray-700 text-white";
    const inactiveClasses = "text-gray-300 hover:bg-gray-700/50 hover:text-white";

    let isActive = false;
    if (path === '/') {
      // Home is active only on the root path
      isActive = currentPath === '/';
    } else {
      // Other links are active if the current path starts with their path
      isActive = currentPath.startsWith(path);
    }
    
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  return (
    <header className="bg-gray-900/70 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <a href="/" onClick={onNavigate} className="flex items-center space-x-3">
              <svg className="h-8 w-8 text-teal-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <h1 className="text-2xl font-bold text-white">DeepTrust AI</h1>
            </a>
          </div>
          <nav className="flex items-center space-x-2 md:space-x-4">
            <a href="/" onClick={onNavigate} className={getLinkClasses('/')}>
              Home
            </a>
            <a href="/app" onClick={onNavigate} className={getLinkClasses('/app')}>
              App
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

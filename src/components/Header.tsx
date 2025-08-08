import React, { useState } from 'react';
import { Library, Upload, Search, User, Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import ProfileModal from './ProfileModal';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

import { useLocation } from 'react-router-dom';

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, searchQuery, onSearchChange }) => {
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <Library className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">LibraLink</h1>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              <nav className="flex items-center space-x-2 sm:space-x-4">
                <Link
                  to="/"
                  className={`px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                    location.pathname === '/' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  My Library
                </Link>
                <Link
                  to="/upload"
                  className={`px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                    location.pathname === '/upload' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  Upload Books
                </Link>
                <Link
                  to="/dashboard"
                  className={`px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                    location.pathname === '/dashboard' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/about"
                  className={`px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                    location.pathname === '/about' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  About / Help
                </Link>
              </nav>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {/* Animated/overlay search */}
            <div className="relative flex items-center">
              {/* Desktop/Tablet: always show full search input */}
              <div className="hidden sm:flex items-center w-full max-w-md">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search books..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    aria-label="Search books"
                  />
                </div>
              </div>
              {/* Mobile: overlay search */}
              <div className="flex sm:hidden items-center">
                <button
                  className="p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                  aria-label="Open search"
                  onClick={() => setShowSearch(true)}
                  style={{ zIndex: 40 }}
                  tabIndex={showSearch ? -1 : 0}
                >
                  <Search className="w-5 h-5" />
                </button>
                {showSearch && (
                  <div className="fixed top-0 left-0 w-full h-16 bg-white dark:bg-gray-900 flex items-center px-4 z-50 border-b border-gray-200 dark:border-gray-700 animate-fade-in">
                    <Search className="absolute left-7 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                    <input
                      type="text"
                      placeholder="Search books..."
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      onBlur={() => { if (!searchQuery) setShowSearch(false); }}
                      autoFocus
                      className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      aria-label="Search books"
                      style={{ minWidth: 0 }}
                    />
                  </div>
                )}
              </div>
            </div>
            
            <button
              onClick={toggleDarkMode}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            <div className="relative">
  <button
    className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
    onClick={() => setProfileOpen(open => !open)}
    title="User Menu"
  >
    <User className="w-5 h-5" />
  </button>
  {user ? (
    <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
  ) : (
    profileOpen && (
      <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50">
        <Link
          to="/login"
          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-t-lg"
          onClick={() => setProfileOpen(false)}
        >
          Sign In
        </Link>
        <Link
          to="/signup"
          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-b-lg"
          onClick={() => setProfileOpen(false)}
        >
          Sign Up
        </Link>
      </div>
    )
  )}
</div>
            
            <button
              className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Open navigation menu"
              onClick={() => setMobileNavOpen(open => !open)}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav-menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      {/* Mobile nav dropdown */}
      {mobileNavOpen && (
        <nav
          id="mobile-nav-menu"
          className="md:hidden fixed top-16 left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-lg z-50 animate-fade-in"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col p-4 space-y-2">
            <li>
              <Link
                to="/"
                className={`block px-4 py-2 rounded-lg font-semibold text-base transition-colors ${location.pathname === '/' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                onClick={() => setMobileNavOpen(false)}
              >
                My Library
              </Link>
            </li>
            <li>
              <Link
                to="/upload"
                className={`block px-4 py-2 rounded-lg font-semibold text-base transition-colors ${location.pathname === '/upload' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                onClick={() => setMobileNavOpen(false)}
              >
                Upload Books
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard"
                className={`block px-4 py-2 rounded-lg font-semibold text-base transition-colors ${location.pathname === '/dashboard' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                onClick={() => setMobileNavOpen(false)}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`block px-4 py-2 rounded-lg font-semibold text-base transition-colors ${location.pathname === '/about' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                onClick={() => setMobileNavOpen(false)}
              >
                About / Help
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
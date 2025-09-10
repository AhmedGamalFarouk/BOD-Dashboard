import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';

const DashboardLayout = ({ children, activeView, onViewChange }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navigationItems = [
    {
      id: 'overview',
      label: 'Overview',
      icon: '📊',
      description: 'General statistics and metrics'
    },
    {
      id: 'posts',
      label: 'Posts Analytics',
      icon: '📝',
      description: 'Posts distribution and engagement'
    },
    {
      id: 'users',
      label: 'User Analytics',
      icon: '👥',
      description: 'User activity and engagement'
    },


  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 bg-card border-r border-border flex flex-col h-screen fixed left-0 top-0 z-40`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border flex-shrink-0">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div>
                <h1 className="text-xl font-bold text-foreground">BOD Analytics</h1>
                <p className="text-sm text-muted-foreground">Data Dashboard</p>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              {sidebarOpen ? '◀' : '▶'}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full text-left p-3 rounded-lg transition-colors flex items-center gap-3 ${
                    activeView === item.id
                      ? 'bg-primary text-primary-foreground shadow-md border-2 border-primary/50'
                      : 'hover:bg-muted text-foreground border-2 border-transparent'
                  } ${!sidebarOpen ? 'justify-center' : ''}`}
                  title={!sidebarOpen ? item.label : ''}
                >
                  <span className={`text-lg ${!sidebarOpen && activeView === item.id ? 'scale-110 drop-shadow-lg' : ''} transition-transform`}>{item.icon}</span>
                  {sidebarOpen && (
                    <div className="flex-1">
                      <div className="font-medium">{item.label}</div>
                      <div className="text-xs opacity-75">{item.description}</div>
                    </div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-border bg-muted/30 space-y-2 flex-shrink-0">
          {/* User Info */}
           {sidebarOpen && user && (
             <div className="relative" ref={userMenuRef}>
               <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-full p-3 rounded-lg transition-colors hover:bg-muted flex items-center gap-3 border-2 border-transparent hover:border-primary/20"
              >
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-medium text-sm">
                  {user.name?.charAt(0) || user.email?.charAt(0) || 'U'}
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium text-foreground text-sm truncate">
                    {user.name || 'User'}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {user.email}
                  </div>
                </div>
                <svg className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* User Menu Dropdown */}
              {showUserMenu && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-background border border-border rounded-lg shadow-lg py-2 z-50">
                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors flex items-center gap-2 text-red-600 hover:text-red-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}
          
          {/* Collapsed user info */}
           {!sidebarOpen && user && (
             <div className="relative" ref={userMenuRef}>
               <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-full p-3 rounded-lg transition-colors hover:bg-muted flex items-center justify-center"
                title={user.name || user.email}
              >
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-medium text-sm">
                  {user.name?.charAt(0) || user.email?.charAt(0) || 'U'}
                </div>
              </button>
              
              {/* User Menu Dropdown for collapsed sidebar */}
              {showUserMenu && (
                <div className="absolute bottom-full left-full ml-2 mb-2 bg-background border border-border rounded-lg shadow-lg py-2 z-50 min-w-48">
                  <div className="px-4 py-2 border-b border-border">
                    <div className="font-medium text-foreground text-sm">
                      {user.name || 'User'}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {user.email}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors flex items-center gap-2 text-red-600 hover:text-red-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`w-full p-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
              sidebarOpen 
                ? 'hover:bg-primary/10 hover:border-primary/20 border-2 border-transparent' 
                : 'hover:bg-primary/20 justify-center'
            } focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2`}
            title={!sidebarOpen ? `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode` : ''}
          >
            <span className={`text-xl transition-all duration-200 ${
              !sidebarOpen ? 'scale-110' : ''
            }`}>
              {theme === 'light' ? '🌙' : '☀️'}
            </span>
            {sidebarOpen && (
              <div className="flex-1 text-left">
                <div className="font-medium text-foreground">
                  {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                </div>
                <div className="text-xs text-muted-foreground opacity-75">
                  Switch theme
                </div>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
        {/* Top Bar */}
        <header className="bg-card border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                {navigationItems.find(item => item.id === activeView)?.label || 'Dashboard'}
              </h2>
              <p className="text-muted-foreground">
                {navigationItems.find(item => item.id === activeView)?.description || 'Analytics Dashboard'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                Last updated: {new Date().toLocaleTimeString()}
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Live data"></div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Chat',
      path: '/main-chat-interface',
      icon: 'MessageCircle',
      tooltip: 'Main Chat Interface'
    },
    {
      label: 'Gallery',
      path: '/response-gallery',
      icon: 'Images',
      tooltip: 'Response Gallery'
    },
    {
      label: 'Voice',
      path: '/voice-input-interface',
      icon: 'Mic',
      tooltip: 'Voice Input Interface'
    },
    {
      label: 'Themes',
      path: '/theme-customization',
      icon: 'Palette',
      tooltip: 'Theme Customization'
    }
  ];

  const secondaryItems = [
    {
      label: 'Settings',
      path: '/settings-dashboard',
      icon: 'Settings',
      tooltip: 'Settings Dashboard'
    }
  ];

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-cosmic border-b border-border">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-cosmic">
              <Icon name="Brain" size={20} color="white" strokeWidth={2.5} />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-fluid-lg font-semibold text-foreground tracking-tight">
              NeuralChat
            </h1>
            <span className="text-xs text-muted-foreground font-mono">
              AI Companion
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Button
              key={item?.path}
              variant="ghost"
              size="sm"
              onClick={() => handleNavigation(item?.path)}
              className="relative group px-3 py-2 rounded-organic transition-all duration-200 hover:bg-muted/50 hover:shadow-glow-accent"
              title={item?.tooltip}
            >
              <div className="flex items-center space-x-2">
                <Icon 
                  name={item?.icon} 
                  size={16} 
                  className="text-muted-foreground group-hover:text-accent transition-colors duration-200" 
                />
                <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors duration-200">
                  {item?.label}
                </span>
              </div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-accent transition-all duration-200 group-hover:w-full rounded-full"></div>
            </Button>
          ))}
          
          {/* Settings Dropdown */}
          <div className="relative ml-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavigation('/settings-dashboard')}
              className="p-2 rounded-organic transition-all duration-200 hover:bg-muted/50 hover:shadow-glow-primary"
              title="Settings Dashboard"
            >
              <Icon 
                name="Settings" 
                size={16} 
                className="text-muted-foreground hover:text-primary transition-colors duration-200" 
              />
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMenu}
            className="p-2 rounded-organic transition-all duration-200 hover:bg-muted/50"
          >
            <Icon 
              name={isMenuOpen ? "X" : "Menu"} 
              size={20} 
              className="text-foreground transition-transform duration-200" 
            />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-cosmic border-b border-border shadow-cosmic-lg animate-slide-down">
          <nav className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <Button
                key={item?.path}
                variant="ghost"
                onClick={() => handleNavigation(item?.path)}
                className="w-full justify-start px-4 py-3 rounded-organic-lg transition-all duration-200 hover:bg-muted/50 hover:shadow-glow-accent"
              >
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={item?.icon} 
                    size={18} 
                    className="text-muted-foreground" 
                  />
                  <span className="text-sm font-medium text-foreground">
                    {item?.label}
                  </span>
                </div>
              </Button>
            ))}
            
            <div className="border-t border-border pt-2 mt-4">
              {secondaryItems?.map((item) => (
                <Button
                  key={item?.path}
                  variant="ghost"
                  onClick={() => handleNavigation(item?.path)}
                  className="w-full justify-start px-4 py-3 rounded-organic-lg transition-all duration-200 hover:bg-muted/50 hover:shadow-glow-primary"
                >
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={item?.icon} 
                      size={18} 
                      className="text-muted-foreground" 
                    />
                    <span className="text-sm font-medium text-foreground">
                      {item?.label}
                    </span>
                  </div>
                </Button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
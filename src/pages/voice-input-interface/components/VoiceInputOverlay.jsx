import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceInputOverlay = ({
  isVisible = false,
  onClose = () => {},
  onNavigateToChat = () => {},
  children,
  className = ""
}) => {
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isVisible]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isVisible) {
        onClose();
      }
    };

    if (isVisible) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-cosmic"
        >
          {/* Animated Background Particles */}
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 20 })?.map((_, index) => (
              <motion.div
                key={index}
                className="absolute w-1 h-1 bg-accent/30 rounded-full"
                animate={{
                  x: [0, Math.random() * window.innerWidth],
                  y: [0, Math.random() * window.innerHeight],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: Math.random() * 10 + 5,
                  repeat: Infinity,
                  ease: "linear",
                  delay: Math.random() * 5
                }}
                style={{
                  left: Math.random() * window.innerWidth,
                  top: Math.random() * window.innerHeight
                }}
              />
            ))}
          </div>

          {/* Header */}
          <motion.header
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="relative z-10 flex items-center justify-between p-6 border-b border-border/50"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-organic bg-accent/20 flex items-center justify-center">
                <Icon name="Mic" size={18} className="text-accent" />
              </div>
              <div>
                <h1 className="text-fluid-lg font-semibold text-foreground">
                  Voice Input
                </h1>
                <p className="text-sm text-muted-foreground">
                  Speak naturally to interact with AI
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onNavigateToChat}
                className="p-2 rounded-organic hover:bg-muted/50"
                title="Go to Chat"
              >
                <Icon name="MessageCircle" size={20} className="text-muted-foreground" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="p-2 rounded-organic hover:bg-muted/50"
                title="Close Voice Input"
              >
                <Icon name="X" size={20} className="text-muted-foreground" />
              </Button>
            </div>
          </motion.header>

          {/* Main Content */}
          <motion.main
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`relative z-10 flex-1 flex flex-col items-center justify-center p-6 ${className}`}
          >
            {children}
          </motion.main>

          {/* Footer */}
          <motion.footer
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="relative z-10 p-6 border-t border-border/50"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} />
                  <span>Privacy Protected</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} />
                  <span>Real-time Processing</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = '/settings-dashboard'}
                  className="text-xs"
                >
                  <Icon name="Settings" size={14} className="mr-2" />
                  Voice Settings
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = '/response-gallery'}
                  className="text-xs"
                >
                  <Icon name="Images" size={14} className="mr-2" />
                  View Gallery
                </Button>
              </div>
            </div>
          </motion.footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VoiceInputOverlay;
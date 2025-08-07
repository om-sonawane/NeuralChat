import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const AmbientBackground = ({ mood = 'neutral', activity = 'idle' }) => {
  const [particles, setParticles] = useState([]);

  // Generate floating particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      const particleCount = activity === 'active' ? 15 : 8;
      
      for (let i = 0; i < particleCount; i++) {
        newParticles?.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2,
          opacity: Math.random() * 0.6 + 0.2,
          duration: Math.random() * 20 + 15,
          delay: Math.random() * 5
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, [activity]);

  // Dynamic color scheme based on mood
  const getMoodColors = () => {
    switch (mood) {
      case 'thinking':
        return {
          gradient: 'from-blue-500/10 via-purple-500/5 to-cyan-500/10',
          particles: 'bg-blue-400/30',
          glow: 'shadow-blue-500/20'
        };
      case 'happy':
        return {
          gradient: 'from-green-500/10 via-emerald-500/5 to-teal-500/10',
          particles: 'bg-green-400/30',
          glow: 'shadow-green-500/20'
        };
      case 'processing':
        return {
          gradient: 'from-orange-500/10 via-yellow-500/5 to-red-500/10',
          particles: 'bg-orange-400/30',
          glow: 'shadow-orange-500/20'
        };
      default:
        return {
          gradient: 'from-primary/10 via-accent/5 to-secondary/10',
          particles: 'bg-primary/30',
          glow: 'shadow-primary/20'
        };
    }
  };

  const colors = getMoodColors();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Main gradient background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${colors?.gradient}`}
        animate={{
          opacity: activity === 'active' ? 1 : 0.7,
        }}
        transition={{ duration: 2 }}
      />
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl"
        animate={{
          scale: activity === 'active' ? [1, 1.2, 1] : [1, 1.1, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: activity === 'active' ? 8 : 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-l from-accent/15 to-secondary/15 blur-3xl"
        animate={{
          scale: activity === 'active' ? [1, 1.3, 1] : [1, 1.15, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: activity === 'active' ? 10 : 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      {/* Floating particles */}
      {particles?.map((particle) => (
        <motion.div
          key={particle?.id}
          className={`absolute rounded-full ${colors?.particles} ${colors?.glow}`}
          style={{
            left: `${particle?.x}%`,
            top: `${particle?.y}%`,
            width: `${particle?.size}px`,
            height: `${particle?.size}px`,
            opacity: particle?.opacity,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            scale: [1, Math.random() * 0.5 + 0.8, 1],
            opacity: [particle?.opacity, particle?.opacity * 0.3, particle?.opacity],
          }}
          transition={{
            duration: particle?.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle?.delay,
          }}
        />
      ))}
      {/* Neural network connections */}
      {activity === 'active' && (
        <div className="absolute inset-0">
          {[...Array(6)]?.map((_, i) => (
            <motion.div
              key={`line-${i}`}
              className="absolute bg-gradient-to-r from-transparent via-accent/20 to-transparent"
              style={{
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 80 + 10}%`,
                width: '2px',
                height: `${Math.random() * 200 + 100}px`,
                transformOrigin: 'center',
              }}
              animate={{
                rotate: [0, 360],
                opacity: [0, 0.8, 0],
                scaleY: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 8 + 4,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      )}
      {/* Subtle mesh gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.1)_100%)]" />
      {/* Dynamic color shift overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"
        animate={{
          opacity: activity === 'typing' ? 0.8 : 0.4,
        }}
        transition={{ duration: 1.5 }}
      />
    </div>
  );
};

export default AmbientBackground;
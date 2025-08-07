import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const VoiceWaveformVisualizer = ({ 
  isListening = false, 
  audioLevel = 0, 
  isProcessing = false,
  className = "" 
}) => {
  const [waveformData, setWaveformData] = useState(Array(32)?.fill(0));
  const animationRef = useRef();

  useEffect(() => {
    if (isListening) {
      const animate = () => {
        setWaveformData(prev => prev?.map((_, index) => {
          const baseHeight = 0.2;
          const audioInfluence = audioLevel * 0.8;
          const randomVariation = Math.random() * 0.3;
          const wavePattern = Math.sin((Date.now() / 1000) + (index * 0.2)) * 0.2;
          
          return Math.max(0.1, baseHeight + audioInfluence + randomVariation + wavePattern);
        }));
        
        animationRef.current = requestAnimationFrame(animate);
      };
      
      animate();
    } else {
      setWaveformData(Array(32)?.fill(0.1));
    }

    return () => {
      if (animationRef?.current) {
        cancelAnimationFrame(animationRef?.current);
      }
    };
  }, [isListening, audioLevel]);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Central Pulse Circle */}
      <motion.div
        className="absolute w-32 h-32 rounded-full border-2 border-accent/30"
        animate={{
          scale: isListening ? [1, 1.2, 1] : 1,
          opacity: isListening ? [0.3, 0.8, 0.3] : 0.3
        }}
        transition={{
          duration: 2,
          repeat: isListening ? Infinity : 0,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent"
        animate={{
          scale: isListening ? [1, 1.1, 1] : 1,
          boxShadow: isListening 
            ? ["0 0 20px rgba(6, 255, 165, 0.3)", "0 0 40px rgba(6, 255, 165, 0.6)", "0 0 20px rgba(6, 255, 165, 0.3)"]
            : "0 0 20px rgba(6, 255, 165, 0.3)"
        }}
        transition={{
          duration: 1.5,
          repeat: isListening ? Infinity : 0,
          ease: "easeInOut"
        }}
      />
      {/* Waveform Bars */}
      <div className="absolute flex items-end justify-center space-x-1">
        {waveformData?.map((height, index) => (
          <motion.div
            key={index}
            className="w-1 bg-gradient-to-t from-accent/60 to-accent rounded-full"
            animate={{
              height: `${height * 60}px`,
              opacity: isListening ? 0.8 : 0.3
            }}
            transition={{
              duration: 0.1,
              ease: "easeOut"
            }}
            style={{
              minHeight: '4px'
            }}
          />
        ))}
      </div>
      {/* Processing Indicator */}
      {isProcessing && (
        <motion.div
          className="absolute w-40 h-40 border-2 border-primary/50 rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-2 h-2 bg-primary rounded-full" />
        </motion.div>
      )}
    </div>
  );
};

export default VoiceWaveformVisualizer;
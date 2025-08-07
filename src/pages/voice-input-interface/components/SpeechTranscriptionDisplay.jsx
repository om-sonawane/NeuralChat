import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const SpeechTranscriptionDisplay = ({
  transcription = "",
  isListening = false,
  isProcessing = false,
  confidence = 0,
  error = null,
  onRetry = () => {},
  onClear = () => {},
  className = ""
}) => {
  const [displayText, setDisplayText] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  // Typing animation effect
  useEffect(() => {
    if (transcription && !isListening) {
      let index = 0;
      const timer = setInterval(() => {
        if (index <= transcription?.length) {
          setDisplayText(transcription?.slice(0, index));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 30);

      return () => clearInterval(timer);
    } else if (isListening) {
      setDisplayText(transcription);
    }
  }, [transcription, isListening]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);

    return () => clearInterval(cursorTimer);
  }, []);

  const getConfidenceColor = () => {
    if (confidence >= 0.8) return "text-success";
    if (confidence >= 0.6) return "text-warning";
    return "text-error";
  };

  const getConfidenceLabel = () => {
    if (confidence >= 0.8) return "High";
    if (confidence >= 0.6) return "Medium";
    return "Low";
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Transcription Display */}
      <div className="relative min-h-[120px] bg-card/50 backdrop-blur-cosmic border border-border rounded-organic-lg p-6">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <Icon name="AlertCircle" size={32} className="text-error mb-3" />
              <h3 className="text-fluid-base font-medium text-error mb-2">
                Voice Recognition Error
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {error}
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={onRetry}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-organic text-sm font-medium hover:bg-primary/90 transition-colors duration-200"
                >
                  <Icon name="RotateCcw" size={16} className="mr-2" />
                  Try Again
                </button>
                <button
                  onClick={onClear}
                  className="px-4 py-2 bg-muted text-muted-foreground rounded-organic text-sm font-medium hover:bg-muted/80 transition-colors duration-200"
                >
                  <Icon name="X" size={16} className="mr-2" />
                  Clear
                </button>
              </div>
            </motion.div>
          ) : isProcessing ? (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="mb-4"
              >
                <Icon name="Loader2" size={32} className="text-accent" />
              </motion.div>
              <p className="text-fluid-base font-medium text-foreground">
                Processing speech...
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Converting your voice to text
              </p>
            </motion.div>
          ) : !displayText && !isListening ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <Icon name="Mic" size={32} className="text-muted-foreground mb-3" />
              <p className="text-fluid-base font-medium text-muted-foreground">
                Ready for voice input
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Tap the microphone to start speaking
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="transcription"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  Transcription
                </span>
                {transcription && confidence > 0 && (
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground">
                      Confidence:
                    </span>
                    <span className={`text-xs font-medium ${getConfidenceColor()}`}>
                      {getConfidenceLabel()} ({Math.round(confidence * 100)}%)
                    </span>
                  </div>
                )}
              </div>
              
              <div className="relative">
                <p className="text-fluid-base text-foreground leading-relaxed min-h-[60px]">
                  {displayText}
                  {isListening && (
                    <motion.span
                      animate={{ opacity: cursorVisible ? 1 : 0 }}
                      className="inline-block w-0.5 h-6 bg-accent ml-1"
                    />
                  )}
                </p>
                
                {isListening && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute -bottom-2 left-0 flex items-center space-x-2"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-2 h-2 bg-accent rounded-full"
                    />
                    <span className="text-xs text-accent font-medium">
                      Listening...
                    </span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* Action Buttons */}
      {displayText && !isListening && !isProcessing && !error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center space-x-3"
        >
          <button
            onClick={onClear}
            className="px-4 py-2 bg-muted text-muted-foreground rounded-organic text-sm font-medium hover:bg-muted/80 transition-colors duration-200 flex items-center space-x-2"
          >
            <Icon name="Trash2" size={16} />
            <span>Clear</span>
          </button>
          
          <button
            onClick={() => navigator.clipboard?.writeText(displayText)}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-organic text-sm font-medium hover:bg-primary/90 transition-colors duration-200 flex items-center space-x-2"
          >
            <Icon name="Copy" size={16} />
            <span>Copy</span>
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default SpeechTranscriptionDisplay;
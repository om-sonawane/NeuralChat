import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import VoiceInputOverlay from './components/VoiceInputOverlay';
import VoiceWaveformVisualizer from './components/VoiceWaveformVisualizer';
import VoiceControlPanel from './components/VoiceControlPanel';
import SpeechTranscriptionDisplay from './components/SpeechTranscriptionDisplay';

const VoiceInputInterface = () => {
  const [isOverlayVisible, setIsOverlayVisible] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [sensitivity, setSensitivity] = useState(0.7);
  const [error, setError] = useState(null);
  
  const recognitionRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const microphoneRef = useRef(null);
  const animationRef = useRef(null);

  // Mock speech recognition for demo purposes
  const mockTranscriptions = [
    "Hello, I would like to know about artificial intelligence and machine learning.",
    "Can you help me understand the benefits of voice interfaces in modern applications?",
    "What are the latest trends in user experience design for conversational AI?",
    "How can I improve the accessibility of my web application for voice input users?",
    "Tell me about the future of voice technology and its impact on daily life."
  ];

  useEffect(() => {
    // Initialize Web Audio API for audio level detection
    const initializeAudio = async () => {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices?.getUserMedia) {
          const stream = await navigator.mediaDevices?.getUserMedia({ audio: true });
          audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
          analyserRef.current = audioContextRef?.current?.createAnalyser();
          microphoneRef.current = audioContextRef?.current?.createMediaStreamSource(stream);
          
          analyserRef.current.fftSize = 256;
          microphoneRef?.current?.connect(analyserRef?.current);
        }
      } catch (err) {
        console.warn('Microphone access denied:', err);
        setError("Microphone access is required for voice input. Please allow microphone permissions.");
      }
    };

    initializeAudio();

    return () => {
      if (audioContextRef?.current) {
        audioContextRef?.current?.close();
      }
      if (animationRef?.current) {
        cancelAnimationFrame(animationRef?.current);
      }
    };
  }, []);

  const updateAudioLevel = () => {
    if (analyserRef?.current && isListening) {
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef?.current?.getByteFrequencyData(dataArray);
      
      const average = dataArray?.reduce((sum, value) => sum + value, 0) / dataArray?.length;
      const normalizedLevel = (average / 255) * sensitivity;
      
      setAudioLevel(normalizedLevel);
      animationRef.current = requestAnimationFrame(updateAudioLevel);
    }
  };

  const startListening = () => {
    if (error) {
      setError(null);
    }

    setIsListening(true);
    setTranscription("");
    setConfidence(0);
    
    // Start audio level monitoring
    updateAudioLevel();

    // Mock speech recognition with realistic delay
    setTimeout(() => {
      if (isListening) {
        const randomTranscription = mockTranscriptions?.[Math.floor(Math.random() * mockTranscriptions?.length)];
        const words = randomTranscription?.split(' ');
        let currentText = "";
        
        words?.forEach((word, index) => {
          setTimeout(() => {
            currentText += (index > 0 ? ' ' : '') + word;
            setTranscription(currentText);
            setConfidence(Math.min(0.95, 0.6 + (index / words?.length) * 0.35));
          }, index * 200);
        });
      }
    }, 1000);
  };

  const stopListening = () => {
    setIsListening(false);
    setIsProcessing(true);
    
    if (animationRef?.current) {
      cancelAnimationFrame(animationRef?.current);
    }
    
    setAudioLevel(0);

    // Mock processing delay
    setTimeout(() => {
      setIsProcessing(false);
      if (transcription) {
        setConfidence(0.92);
      }
    }, 1500);
  };

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleRetry = () => {
    setError(null);
    setTranscription("");
    setConfidence(0);
    startListening();
  };

  const handleClear = () => {
    setTranscription("");
    setConfidence(0);
    setError(null);
  };

  const handleCloseOverlay = () => {
    if (isListening) {
      stopListening();
    }
    setIsOverlayVisible(false);
    window.location.href = '/main-chat-interface';
  };

  const handleNavigateToChat = () => {
    if (transcription) {
      // In a real app, this would pass the transcription to the chat interface
      localStorage.setItem('voiceInput', transcription);
    }
    window.location.href = '/main-chat-interface';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <VoiceInputOverlay
        isVisible={isOverlayVisible}
        onClose={handleCloseOverlay}
        onNavigateToChat={handleNavigateToChat}
        className="pt-16"
      >
        <div className="w-full max-w-4xl mx-auto space-y-8">
          {/* Main Waveform Visualizer */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex justify-center"
          >
            <VoiceWaveformVisualizer
              isListening={isListening}
              audioLevel={audioLevel}
              isProcessing={isProcessing}
              className="w-80 h-80"
            />
          </motion.div>

          {/* Voice Control Panel */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <VoiceControlPanel
              isListening={isListening}
              isProcessing={isProcessing}
              onToggleListening={handleToggleListening}
              onStop={stopListening}
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
              sensitivity={sensitivity}
              onSensitivityChange={setSensitivity}
            />
          </motion.div>

          {/* Speech Transcription Display */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <SpeechTranscriptionDisplay
              transcription={transcription}
              isListening={isListening}
              isProcessing={isProcessing}
              confidence={confidence}
              error={error}
              onRetry={handleRetry}
              onClear={handleClear}
            />
          </motion.div>
        </div>
      </VoiceInputOverlay>
    </div>
  );
};

export default VoiceInputInterface;
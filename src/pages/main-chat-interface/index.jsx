import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import AmbientBackground from './components/AmbientBackground';
import ChatAvatar from './components/ChatAvatar';
import ConversationFlow from './components/ConversationFlow';
import ChatInput from './components/ChatInput';
import FloatingActions from './components/FloatingActions';
import { generateEnhancedResponse, streamEnhancedResponse } from '../../services/geminiAPI';

const MainChatInterface = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [avatarMood, setAvatarMood] = useState('neutral');
  const [backgroundActivity, setBackgroundActivity] = useState('idle');
  const [isActionsExpanded, setIsActionsExpanded] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [streamingMessage, setStreamingMessage] = useState('');
  const [currentStreamingId, setCurrentStreamingId] = useState(null);

  // Load any existing conversation from localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem('neuralchat-messages');
    if (savedMessages) {
      try {
        const parsedMessages = JSON.parse(savedMessages);
        setMessages(parsedMessages);
      } catch (error) {
        console.error('Error loading saved messages:', error);
      }
    }
  }, []);

  // Save messages to localStorage whenever messages change
  useEffect(() => {
    if (messages?.length > 0) {
      localStorage.setItem('neuralchat-messages', JSON.stringify(messages));
    }
  }, [messages]);

  const handleSendMessage = async (messageContent, imageFile = null) => {
    if (!messageContent?.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: messageContent?.trim(),
      timestamp: new Date(),
      type: 'text',
      ...(imageFile && { attachments: [imageFile?.name] })
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);
    setAvatarMood('thinking');
    setBackgroundActivity('active');

    try {
      // For streaming response
      const aiMessageId = Date.now() + 1;
      setCurrentStreamingId(aiMessageId);
      setStreamingMessage('');

      // Add placeholder for streaming message
      const placeholderMessage = {
        id: aiMessageId,
        sender: 'ai',
        content: '',
        timestamp: new Date(),
        type: 'text',
        isStreaming: true
      };
      setMessages(prev => [...prev, placeholderMessage]);

      let fullStreamedText = '';

      await streamEnhancedResponse(
        messageContent,
        // onChunk callback
        (chunk, fullText) => {
          fullStreamedText = fullText;
          setStreamingMessage(fullText);
          setMessages(prev => prev?.map(msg => 
            msg?.id === aiMessageId 
              ? { ...msg, content: fullText }
              : msg
          ));
        },
        // onComplete callback
        (finalResponse) => {
          setIsTyping(false);
          setAvatarMood('happy');
          setBackgroundActivity('idle');
          setCurrentStreamingId(null);
          setStreamingMessage('');

          // Update the message with final response data
          setMessages(prev => prev?.map(msg => 
            msg?.id === aiMessageId 
              ? { 
                  ...finalResponse,
                  id: aiMessageId,
                  sender: 'ai',
                  isStreaming: false
                }
              : msg
          ));

          // Update conversation history for context
          setConversationHistory(prev => [
            ...prev,
            { role: 'user', parts: [{ text: messageContent }] },
            { role: 'model', parts: [{ text: finalResponse?.content }] }
          ]);
        }
      );

    } catch (error) {
      console.error('Error generating AI response:', error);
      setIsTyping(false);
      setAvatarMood('neutral');
      setBackgroundActivity('idle');
      setCurrentStreamingId(null);
      setStreamingMessage('');

      // Add error message
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        content: 'I apologize, but I encountered an error while processing your request. Please try again or check your internet connection.',
        timestamp: new Date(),
        type: 'text',
        isError: true
      };

      setMessages(prev => {
        // Remove the placeholder streaming message and add error
        const withoutPlaceholder = prev?.filter(msg => msg?.id !== currentStreamingId);
        return [...withoutPlaceholder, errorMessage];
      });
    }
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    setAvatarMood(isRecording ? 'neutral' : 'processing');
    setBackgroundActivity(isRecording ? 'idle' : 'typing');

    if (!isRecording) {
      // Simulate voice recording - in a real app, implement actual speech recognition
      setTimeout(() => {
        setIsRecording(false);
        setAvatarMood('neutral');
        setBackgroundActivity('idle');
        handleSendMessage("This is a voice message converted to text");
      }, 3000);
    }
  };

  const handleMessageInteraction = async (action, messageId, data) => {
    switch (action) {
      case 'copy':
        try {
          await navigator.clipboard?.writeText(data);
          // Could add a toast notification here
        } catch (error) {
          console.error('Failed to copy text:', error);
        }
        break;
        
      case 'regenerate':
        const messageToRegenerate = messages?.find(msg => msg?.id === messageId);
        if (messageToRegenerate) {
          // Find the user message that preceded this AI response
          const messageIndex = messages?.findIndex(msg => msg?.id === messageId);
          const previousUserMessage = messages?.slice(0, messageIndex)?.reverse()?.find(msg => msg?.sender === 'user');
          
          if (previousUserMessage) {
            setIsTyping(true);
            setAvatarMood('thinking');
            setBackgroundActivity('active');

            try {
              const regeneratedResponse = await generateEnhancedResponse(
                previousUserMessage?.content,
                conversationHistory
              );

              setMessages(prev => prev?.map(msg => 
                msg?.id === messageId 
                  ? { 
                      ...regeneratedResponse,
                      id: messageId,
                      sender: 'ai'
                    } 
                  : msg
              ));
            } catch (error) {
              console.error('Error regenerating response:', error);
            }

            setIsTyping(false);
            setAvatarMood('happy');
            setBackgroundActivity('idle');
          }
        }
        break;
        
      case 'send':
        handleSendMessage(data);
        break;
        
      default:
        if (typeof data === 'string') {
          handleSendMessage(data);
        }
    }
  };

  const handleFloatingAction = (actionId) => {
    switch (actionId) {
      case 'clear':
        setMessages([]);
        setConversationHistory([]);
        setAvatarMood('neutral');
        setBackgroundActivity('idle');
        localStorage.removeItem('neuralchat-messages');
        break;
        
      case 'export':
        const exportData = {
          messages: messages,
          exportedAt: new Date()?.toISOString(),
          totalMessages: messages?.length
        };
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `neuralchat-export-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
        document.body?.appendChild(a);
        a?.click();
        document.body?.removeChild(a);
        URL.revokeObjectURL(url);
        break;
        
      case 'gallery': navigate('/response-gallery');
        break;
        
      case 'settings': navigate('/settings-dashboard');
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Ambient Background */}
      <AmbientBackground 
        mood={avatarMood} 
        activity={backgroundActivity}
      />
      {/* Header */}
      <Header />
      {/* Chat Avatar */}
      <ChatAvatar 
        mood={avatarMood}
        isActive={backgroundActivity !== 'idle'}
        isTyping={isTyping}
      />
      {/* Main Chat Container */}
      <div className="flex flex-col h-screen pt-16 pb-32">
        {/* Conversation Flow */}
        <ConversationFlow
          messages={messages}
          isTyping={isTyping}
          onMessageInteraction={handleMessageInteraction}
          className="flex-1"
        />
      </div>
      {/* Chat Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        onVoiceInput={handleVoiceInput}
        isRecording={isRecording}
        isTyping={isTyping}
      />
      {/* Floating Actions */}
      <FloatingActions
        onAction={handleFloatingAction}
        isExpanded={isActionsExpanded}
        onToggle={() => setIsActionsExpanded(!isActionsExpanded)}
      />
      {/* Mobile Navigation Hint */}
      <div className="fixed top-20 right-6 z-20 md:hidden">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/settings-dashboard')}
          className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-cosmic border border-border shadow-cosmic hover:shadow-glow-primary"
        >
          <Icon name="Menu" size={18} className="text-muted-foreground" />
        </Button>
      </div>
      {/* Connection Status */}
      <div className="fixed bottom-4 left-4 z-20">
        <div className="flex items-center space-x-2 bg-card/80 backdrop-blur-cosmic px-3 py-2 rounded-full border border-border shadow-cosmic">
          <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${
            import.meta.env?.VITE_GEMINI_API_KEY && import.meta.env?.VITE_GEMINI_API_KEY !== 'your-gemini-api-key-here' ?'bg-success animate-pulse' :'bg-destructive'
          }`}></div>
          <span className="text-xs text-muted-foreground">
            {import.meta.env?.VITE_GEMINI_API_KEY && import.meta.env?.VITE_GEMINI_API_KEY !== 'your-gemini-api-key-here' ?'Connected' :'API Key Required'
            }
          </span>
        </div>
      </div>
      {/* AI Model Indicator */}
      <div className="fixed bottom-4 right-4 z-20">
        <div className="flex items-center space-x-2 bg-card/80 backdrop-blur-cosmic px-3 py-2 rounded-full border border-border shadow-cosmic">
          <div className="w-2 h-2 bg-accent rounded-full"></div>
          <span className="text-xs text-muted-foreground">Gemini AI</span>
        </div>
      </div>
    </div>
  );
};

export default MainChatInterface;
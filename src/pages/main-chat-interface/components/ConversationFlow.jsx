import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import ChatBubble from './ChatBubble';
import Icon from '../../../components/AppIcon';

const ConversationFlow = ({ 
  messages = [], 
  isTyping = false,
  onMessageInteraction = () => {},
  className = ""
}) => {
  const scrollRef = useRef(null);
  const lastMessageRef = useRef(null);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (lastMessageRef?.current) {
      lastMessageRef?.current?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'end' 
      });
    }
  }, [messages, isTyping]);

  const handleInteraction = (action, messageId, data) => {
    onMessageInteraction(action, messageId, data);
  };

  const suggestedPrompts = [
    {
      icon: "Lightbulb",
      title: "Creative Writing",
      prompt: "Help me write a creative story about space exploration",
      color: "from-yellow-500/20 to-orange-500/20",
      iconBg: "bg-yellow-500/20",
      emoji: "💡"
    },
    {
      icon: "Code",
      title: "Code Assistant",
      prompt: "Explain React hooks with practical examples and best practices",
      color: "from-blue-500/20 to-cyan-500/20",
      iconBg: "bg-blue-500/20",
      emoji: "💻"
    },
    {
      icon: "BarChart3",
      title: "Data Analysis",
      prompt: "Analyze current market trends in artificial intelligence and machine learning",
      color: "from-green-500/20 to-emerald-500/20",
      iconBg: "bg-green-500/20",
      emoji: "📊"
    },
    {
      icon: "BookOpen",
      title: "Learning Helper",
      prompt: "Explain quantum computing concepts in simple, understandable terms",
      color: "from-purple-500/20 to-pink-500/20",
      iconBg: "bg-purple-500/20",
      emoji: "📚"
    }
  ];

  return (
    <div 
      ref={scrollRef}
      className={`
        flex-1 overflow-y-auto px-4 py-6 space-y-4
        scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent
        ${className}
      `}
    >
      <div className="max-w-4xl mx-auto">
        {/* Welcome Message */}
        {messages?.length === 0 && !isTyping && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center shadow-cosmic animate-float"
            >
              <span className="text-3xl">🧠</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-fluid-xl font-bold text-foreground mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            >
              Welcome to NeuralChat
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-muted-foreground max-w-lg mx-auto leading-relaxed"
            >
              Experience cutting-edge AI conversation with Google's Gemini. Ask questions, explore ideas, generate code, or dive into creative projects.
            </motion.p>
            
            {/* Enhanced Suggested Prompts */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
            >
              {suggestedPrompts?.map((suggestion, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.02, 
                    y: -4,
                    boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.25)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    relative overflow-hidden p-6 bg-gradient-to-br ${suggestion?.color}
                    border border-border rounded-organic-lg hover:border-accent/50 
                    transition-all duration-300 cursor-pointer group backdrop-blur-sm
                  `}
                  onClick={() => handleInteraction('send', null, suggestion?.prompt)}
                >
                  <div className="flex items-start space-x-4">
                    <motion.div 
                      whileHover={{ rotate: 10 }}
                      className={`
                        w-12 h-12 rounded-organic ${suggestion?.iconBg} flex items-center justify-center 
                        group-hover:bg-accent/20 transition-all duration-300 relative z-10
                      `}
                    >
                      <span className="text-xl">{suggestion?.emoji}</span>
                    </motion.div>
                    
                    <div className="flex-1 text-left relative z-10">
                      <h3 className="font-semibold text-card-foreground group-hover:text-accent transition-colors duration-300 mb-2">
                        {suggestion?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-muted-foreground/80 transition-colors duration-300">
                        {suggestion?.prompt}
                      </p>
                    </div>
                  </div>
                  
                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  
                  {/* Arrow indicator */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="absolute top-4 right-4 text-accent"
                  >
                    <Icon name="ArrowUpRight" size={16} />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* Feature highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="mt-12 flex flex-wrap justify-center gap-6 text-xs text-muted-foreground"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span>Real-time streaming</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span>Context awareness</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span>Multi-format responses</span>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Messages */}
        {messages?.map((message, index) => (
          <motion.div
            key={message?.id || index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <ChatBubble
              message={message}
              isUser={message?.sender === 'user'}
              onInteraction={(action, data) => handleInteraction(action, message?.id, data)}
              className="animate-fade-in"
            />
          </motion.div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <ChatBubble
              isTyping={true}
              className="animate-fade-in"
            />
          </motion.div>
        )}

        {/* Scroll anchor */}
        <div ref={lastMessageRef} className="h-1" />
      </div>
    </div>
  );
};

export default ConversationFlow;
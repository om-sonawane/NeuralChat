import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatInput = ({ 
  onSendMessage = () => {}, 
  onVoiceInput = () => {},
  isRecording = false,
  isTyping = false,
  className = ""
}) => {
  const [message, setMessage] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !isTyping) {
      onSendMessage(message?.trim());
      setMessage('');
      setIsExpanded(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e) => {
    setMessage(e?.target?.value);
    
    // Auto-resize textarea
    const textarea = textareaRef?.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea?.scrollHeight, 120)}px`;
      setIsExpanded(textarea?.scrollHeight > 48);
    }
  };

  const handleVoiceToggle = () => {
    onVoiceInput();
  };

  useEffect(() => {
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef?.current?.scrollHeight, 120)}px`;
    }
  }, [message]);

  return (
    <div className={`
      fixed bottom-0 left-0 right-0 z-30 bg-background/80 backdrop-blur-cosmic
      border-t border-border p-4 ${className}
    `}>
      <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="relative">
          <div className={`
            flex items-end space-x-3 bg-card border border-border rounded-organic-lg
            p-3 shadow-cosmic transition-all duration-300
            ${isExpanded ? 'rounded-organic' : 'rounded-organic-lg'}
            ${isRecording ? 'border-accent shadow-glow-accent' : 'hover:border-accent/50'}
          `}>
            
            {/* Voice Input Button */}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleVoiceToggle}
              disabled={isTyping}
              className={`
                p-2 rounded-organic transition-all duration-200
                ${isRecording 
                  ? 'bg-accent text-accent-foreground animate-pulse' 
                  : 'hover:bg-accent/20 text-muted-foreground hover:text-accent'
                }
              `}
            >
              <Icon 
                name={isRecording ? "Square" : "Mic"} 
                size={18} 
                className="transition-transform duration-200" 
              />
            </Button>

            {/* Voice Waveform Animation */}
            {isRecording && (
              <div className="flex items-center space-x-1 px-2">
                {[...Array(5)]?.map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-accent rounded-full animate-pulse"
                    style={{
                      height: `${Math.random() * 20 + 10}px`,
                      animationDelay: `${i * 100}ms`,
                      animationDuration: '1s'
                    }}
                  />
                ))}
              </div>
            )}

            {/* Text Input */}
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder={isRecording ? "Recording..." : "Type your message..."}
                disabled={isTyping || isRecording}
                className={`
                  w-full bg-transparent text-card-foreground placeholder-muted-foreground
                  border-none outline-none resize-none min-h-[24px] max-h-[120px]
                  text-sm leading-6 py-1
                  ${isRecording ? 'opacity-50' : ''}
                `}
                rows={1}
              />
              
              {/* Character Count */}
              {message?.length > 0 && (
                <div className="absolute -bottom-5 right-0 text-xs text-muted-foreground">
                  {message?.length}/2000
                </div>
              )}
            </div>

            {/* Send Button */}
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              disabled={!message?.trim() || isTyping || isRecording}
              className={`
                p-2 rounded-organic transition-all duration-200
                ${message?.trim() && !isTyping && !isRecording
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-primary' 
                  : 'text-muted-foreground hover:bg-muted/50'
                }
              `}
            >
              <Icon 
                name={isTyping ? "Loader2" : "Send"} 
                size={18} 
                className={isTyping ? "animate-spin" : "transition-transform duration-200 hover:translate-x-0.5"} 
              />
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex space-x-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs px-3 py-1 rounded-full hover:bg-muted/50"
                onClick={() => setMessage("Explain this concept in simple terms")}
              >
                <Icon name="HelpCircle" size={14} className="mr-1" />
                Explain
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs px-3 py-1 rounded-full hover:bg-muted/50"
                onClick={() => setMessage("Create a summary of")}
              >
                <Icon name="FileText" size={14} className="mr-1" />
                Summarize
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs px-3 py-1 rounded-full hover:bg-muted/50"
                onClick={() => setMessage("Generate code for")}
              >
                <Icon name="Code" size={14} className="mr-1" />
                Code
              </Button>
            </div>

            <div className="text-xs text-muted-foreground">
              Press Enter to send, Shift+Enter for new line
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatInput;
import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatBubble = ({ 
  message, 
  isUser = false, 
  isTyping = false,
  onInteraction = () => {},
  className = ""
}) => {
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const renderContent = () => {
    if (isTyping) {
      return (
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <span className="text-sm text-muted-foreground">AI is thinking...</span>
        </div>
      );
    }

    // Handle streaming messages
    if (message?.isStreaming) {
      return (
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span className="text-xs text-muted-foreground">Generating response...</span>
          </div>
          {message?.content && (
            <p className="text-sm text-card-foreground whitespace-pre-wrap animate-fade-in">
              {message?.content}<span className="animate-pulse">▊</span>
            </p>
          )}
        </div>
      );
    }

    if (message?.type === 'interactive') {
      return (
        <div className="space-y-3">
          <p className="text-sm text-card-foreground whitespace-pre-wrap">{message?.content}</p>
          <div className="flex flex-wrap gap-2">
            {message?.options?.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => onInteraction('send', null, option)}
                className="text-xs px-3 py-1 rounded-full hover:bg-accent/20 hover:border-accent transition-all duration-200"
              >
                {option}
              </Button>
            ))}
          </div>
        </div>
      );
    }

    if (message?.type === 'list') {
      return (
        <div className="space-y-2">
          <div className="text-sm text-card-foreground whitespace-pre-wrap prose prose-sm max-w-none">
            {message?.content}
          </div>
        </div>
      );
    }

    if (message?.type === 'chart') {
      return (
        <div className="space-y-3">
          <p className="text-sm text-card-foreground">{message?.content}</p>
          <div className="w-full h-32 bg-muted/20 rounded-organic flex items-center justify-center border border-border">
            <Icon name="BarChart3" size={32} className="text-accent" />
            <span className="ml-2 text-sm text-muted-foreground">Chart Visualization</span>
          </div>
        </div>
      );
    }

    if (message?.type === 'code') {
      return (
        <div className="space-y-2">
          {message?.title && (
            <div className="flex items-center space-x-2">
              <Icon name="Code" size={16} className="text-accent" />
              <p className="text-sm font-medium text-card-foreground">{message?.title}</p>
            </div>
          )}
          <div className="bg-background/50 border border-border rounded-organic p-4 font-mono text-sm overflow-x-auto">
            <pre className="text-accent whitespace-pre-wrap">{message?.content}</pre>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onInteraction('copy', message?.id, message?.content)}
            className="text-xs px-2 py-1 rounded-full hover:bg-accent/20"
          >
            <Icon name="Copy" size={12} className="mr-1" />
            Copy Code
          </Button>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <p className="text-sm text-card-foreground whitespace-pre-wrap leading-relaxed">
          {message?.content}
        </p>
        {message?.attachments && (
          <div className="flex flex-wrap gap-2">
            {message?.attachments?.map((attachment, index) => (
              <div key={index} className="flex items-center space-x-2 bg-muted/20 px-2 py-1 rounded-full">
                <Icon name="Paperclip" size={14} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{attachment}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`
      flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in
      ${className}
    `}>
      <div className={`
        max-w-[85%] md:max-w-[75%] relative group
        ${isUser 
          ? 'bg-primary text-primary-foreground ml-4' 
          : message?.isError
            ? 'bg-destructive/10 text-destructive border border-destructive/20 mr-4' :'bg-card text-card-foreground border border-border mr-4'
        }
        ${isTyping || message?.isStreaming ? 'animate-pulse' : ''}
        rounded-organic-lg p-4 shadow-cosmic
        transition-all duration-300 hover:shadow-cosmic-lg
      `}>
        {/* Message Content */}
        {renderContent()}

        {/* Timestamp */}
        {!isTyping && !message?.isStreaming && message?.timestamp && (
          <div className={`
            text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200
            ${isUser 
              ? 'text-primary-foreground/70' 
              : message?.isError 
                ? 'text-destructive/70' :'text-muted-foreground'
            }
          `}>
            {formatTimestamp(message?.timestamp)}
          </div>
        )}

        {/* Message Actions */}
        {!isTyping && !isUser && !message?.isStreaming && (
          <div className="absolute -right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="flex flex-col space-y-1">
              <Button
                variant="ghost"
                size="sm"
                className="w-8 h-8 p-0 bg-card border border-border rounded-full shadow-cosmic hover:bg-accent/20 transition-all duration-200"
                onClick={() => onInteraction('copy', message?.id, message?.content)}
                title="Copy message"
              >
                <Icon name="Copy" size={14} className="text-muted-foreground" />
              </Button>
              {!message?.isError && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-8 h-8 p-0 bg-card border border-border rounded-full shadow-cosmic hover:bg-accent/20 transition-all duration-200"
                  onClick={() => onInteraction('regenerate', message?.id)}
                  title="Regenerate response"
                >
                  <Icon name="RotateCcw" size={14} className="text-muted-foreground" />
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Enhanced Bubble Tail with gradient */}
        <div className={`
          absolute top-4 w-0 h-0
          ${isUser 
            ? 'right-[-8px] border-l-[8px] border-l-primary border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent' 
            : message?.isError
              ? 'left-[-8px] border-r-[8px] border-r-destructive/10 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent'
              : 'left-[-8px] border-r-[8px] border-r-card border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent'
          }
        `} />
      </div>
    </div>
  );
};

export default ChatBubble;
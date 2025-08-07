import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';
import ModalOverlayManager from '../../../components/ui/ModalOverlayManager';

const ResponsePreviewModal = ({ 
  response, 
  isOpen, 
  onClose, 
  onCopy, 
  onShare, 
  onFavorite,
  onInsertToChat 
}) => {
  const [activeTab, setActiveTab] = useState('preview');

  if (!response) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      year: 'numeric',
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'text': return 'FileText';
      case 'interactive': return 'MousePointer';
      case 'charts': return 'BarChart3';
      case 'code': return 'Code';
      case 'media': return 'Image';
      default: return 'File';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'text': return 'text-blue-400 bg-blue-400/10';
      case 'interactive': return 'text-accent bg-accent/10';
      case 'charts': return 'text-purple-400 bg-purple-400/10';
      case 'code': return 'text-green-400 bg-green-400/10';
      case 'media': return 'text-pink-400 bg-pink-400/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const tabs = [
    { id: 'preview', label: 'Preview', icon: 'Eye' },
    { id: 'raw', label: 'Raw Content', icon: 'Code' },
    { id: 'metadata', label: 'Details', icon: 'Info' }
  ];

  const renderPreviewContent = () => {
    switch (response?.type) {
      case 'media':
        return (
          <div className="space-y-4">
            <div className="relative rounded-organic-lg overflow-hidden bg-muted/20">
              <Image
                src={response?.preview || response?.content}
                alt={response?.title}
                className="w-full h-auto max-h-96 object-contain"
              />
            </div>
            {response?.description && (
              <p className="text-sm text-muted-foreground">{response?.description}</p>
            )}
          </div>
        );
      
      case 'code':
        return (
          <div className="bg-muted/20 rounded-organic-lg p-4 overflow-x-auto">
            <pre className="text-sm font-mono text-foreground whitespace-pre-wrap">
              <code>{response?.content}</code>
            </pre>
          </div>
        );
      
      case 'charts':
        return (
          <div className="space-y-4">
            <div className="h-64 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-organic-lg flex items-center justify-center">
              <div className="text-center">
                <Icon name="BarChart3" size={48} className="text-purple-400 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Chart Preview</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{response?.content}</p>
          </div>
        );
      
      case 'interactive':
        return (
          <div className="space-y-4">
            <div className="h-48 bg-gradient-to-br from-accent/10 to-primary/10 rounded-organic-lg flex items-center justify-center">
              <div className="text-center">
                <Icon name="MousePointer" size={48} className="text-accent mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Interactive Component</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{response?.content}</p>
          </div>
        );
      
      default:
        return (
          <div className="prose prose-sm max-w-none text-foreground">
            <p className="whitespace-pre-wrap">{response?.content}</p>
          </div>
        );
    }
  };

  const renderRawContent = () => {
    return (
      <div className="bg-muted/20 rounded-organic-lg p-4">
        <pre className="text-sm font-mono text-foreground whitespace-pre-wrap overflow-x-auto">
          {response?.content}
        </pre>
      </div>
    );
  };

  const renderMetadata = () => {
    return (
      <div className="space-y-6">
        {/* Basic Info */}
        <div>
          <h4 className="text-sm font-medium text-card-foreground mb-3">Basic Information</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Type:</span>
              <div className="flex items-center space-x-2">
                <Icon name={getTypeIcon(response?.type)} size={14} className={getTypeColor(response?.type)?.split(' ')?.[0]} />
                <span className="capitalize text-card-foreground">{response?.type}</span>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created:</span>
              <span className="text-card-foreground">{formatDate(response?.createdAt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Length:</span>
              <span className="text-card-foreground">{response?.content?.length} characters</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Favorite:</span>
              <span className="text-card-foreground">{response?.favorite ? 'Yes' : 'No'}</span>
            </div>
          </div>
        </div>
        {/* Tags */}
        <div>
          <h4 className="text-sm font-medium text-card-foreground mb-3">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {response?.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        {/* Conversation Context */}
        {response?.conversationId && (
          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-3">Conversation Context</h4>
            <div className="p-3 bg-muted/20 rounded-organic border border-border">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="MessageCircle" size={14} className="text-muted-foreground" />
                <span className="text-sm font-medium text-card-foreground">
                  {response?.conversationTitle || 'Untitled Conversation'}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Generated during conversation on {formatDate(response?.createdAt)}
              </p>
            </div>
          </div>
        )}
        {/* Usage Stats */}
        <div>
          <h4 className="text-sm font-medium text-card-foreground mb-3">Usage Statistics</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-center p-3 bg-muted/20 rounded-organic">
              <div className="text-lg font-semibold text-accent">{response?.views || 0}</div>
              <div className="text-xs text-muted-foreground">Views</div>
            </div>
            <div className="text-center p-3 bg-muted/20 rounded-organic">
              <div className="text-lg font-semibold text-primary">{response?.copies || 0}</div>
              <div className="text-xs text-muted-foreground">Copies</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <ModalOverlayManager
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      className="max-h-[90vh]"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-organic flex items-center justify-center ${getTypeColor(response?.type)?.split(' ')?.[1]}`}>
            <Icon name={getTypeIcon(response?.type)} size={20} className={getTypeColor(response?.type)?.split(' ')?.[0]} />
          </div>
          <div>
            <h2 className="text-fluid-lg font-semibold text-card-foreground">
              {response?.title}
            </h2>
            <p className="text-sm text-muted-foreground">
              {formatDate(response?.createdAt)}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFavorite(response)}
            className="p-2"
            title={response?.favorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Icon 
              name="Heart" 
              size={18} 
              className={response?.favorite ? "text-error fill-current" : "text-muted-foreground"}
            />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onCopy(response)}
            className="p-2"
            title="Copy content"
          >
            <Icon name="Copy" size={18} className="text-muted-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onShare(response)}
            className="p-2"
            title="Share response"
          >
            <Icon name="Share2" size={18} className="text-muted-foreground" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onInsertToChat(response)}
            className="px-3 py-2"
          >
            <Icon name="MessageCircle" size={16} className="mr-2" />
            Insert to Chat
          </Button>
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-1 px-6">
          {tabs?.map((tab) => (
            <Button
              key={tab?.id}
              variant="ghost"
              size="sm"
              onClick={() => setActiveTab(tab?.id)}
              className={`
                px-4 py-3 rounded-none border-b-2 transition-all duration-200
                ${activeTab === tab?.id 
                  ? 'border-accent text-accent bg-accent/5' :'border-transparent text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name={tab?.icon} size={16} className="mr-2" />
              {tab?.label}
            </Button>
          ))}
        </nav>
      </div>
      {/* Content */}
      <div className="p-6 overflow-y-auto max-h-[60vh]">
        {activeTab === 'preview' && renderPreviewContent()}
        {activeTab === 'raw' && renderRawContent()}
        {activeTab === 'metadata' && renderMetadata()}
      </div>
    </ModalOverlayManager>
  );
};

export default ResponsePreviewModal;
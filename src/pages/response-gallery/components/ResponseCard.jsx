import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ResponseCard = ({ 
  response, 
  viewMode = 'grid', 
  onSelect, 
  onCopy, 
  onShare, 
  onFavorite,
  className = ""
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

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
      case 'text': return 'text-blue-400';
      case 'interactive': return 'text-accent';
      case 'charts': return 'text-purple-400';
      case 'code': return 'text-green-400';
      case 'media': return 'text-pink-400';
      default: return 'text-muted-foreground';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const truncateContent = (content, maxLength) => {
    if (content?.length <= maxLength) return content;
    return content?.substring(0, maxLength) + '...';
  };

  const handleCardClick = () => {
    onSelect(response);
  };

  const handleActionClick = (e, action) => {
    e?.stopPropagation();
    action();
  };

  if (viewMode === 'list') {
    return (
      <div
        className={`
          group bg-card/50 border border-border rounded-organic-lg p-4
          hover:bg-card hover:border-accent/30 hover:shadow-glow-accent
          transition-all duration-300 cursor-pointer ${className}
        `}
        onClick={handleCardClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex items-start space-x-4">
          {/* Type Icon */}
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-organic bg-muted/30 flex items-center justify-center">
              <Icon 
                name={getTypeIcon(response?.type)} 
                size={18} 
                className={getTypeColor(response?.type)}
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-fluid-base font-medium text-card-foreground truncate">
                {response?.title}
              </h3>
              <div className="flex items-center space-x-1 ml-4">
                {response?.favorite && (
                  <Icon name="Heart" size={14} className="text-error fill-current" />
                )}
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatDate(response?.createdAt)}
                </span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {truncateContent(response?.content, 120)}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {response?.tags?.slice(0, 3)?.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                  >
                    {tag}
                  </span>
                ))}
                {response?.tags?.length > 3 && (
                  <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                    +{response?.tags?.length - 3}
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className={`
                flex items-center space-x-1 transition-opacity duration-200
                ${isHovered ? 'opacity-100' : 'opacity-0'}
              `}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => handleActionClick(e, () => onCopy(response))}
                  className="p-1 hover:bg-muted/50 rounded-full"
                  title="Copy content"
                >
                  <Icon name="Copy" size={14} className="text-muted-foreground" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => handleActionClick(e, () => onShare(response))}
                  className="p-1 hover:bg-muted/50 rounded-full"
                  title="Share response"
                >
                  <Icon name="Share2" size={14} className="text-muted-foreground" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => handleActionClick(e, () => onFavorite(response))}
                  className="p-1 hover:bg-muted/50 rounded-full"
                  title={response?.favorite ? "Remove from favorites" : "Add to favorites"}
                >
                  <Icon 
                    name="Heart" 
                    size={14} 
                    className={response?.favorite ? "text-error fill-current" : "text-muted-foreground"}
                  />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid/Masonry view
  return (
    <div
      className={`
        group bg-card/50 border border-border rounded-organic-lg overflow-hidden
        hover:bg-card hover:border-accent/30 hover:shadow-glow-accent hover:scale-105
        transition-all duration-300 cursor-pointer ${className}
      `}
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Preview Section */}
      {response?.type === 'media' && response?.preview && (
        <div className="relative h-32 bg-muted/20 overflow-hidden">
          <Image
            src={response?.preview}
            alt={response?.title}
            className={`
              w-full h-full object-cover transition-all duration-300
              ${imageLoaded ? 'opacity-100' : 'opacity-0'}
              ${isHovered ? 'scale-110' : 'scale-100'}
            `}
            onLoad={() => setImageLoaded(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
        </div>
      )}
      {response?.type === 'charts' && (
        <div className="h-24 bg-gradient-to-br from-purple-500/10 to-blue-500/10 flex items-center justify-center">
          <Icon name="BarChart3" size={32} className="text-purple-400 opacity-60" />
        </div>
      )}
      {response?.type === 'interactive' && (
        <div className="h-20 bg-gradient-to-br from-accent/10 to-primary/10 flex items-center justify-center">
          <Icon name="MousePointer" size={28} className="text-accent opacity-60" />
        </div>
      )}
      {/* Content Section */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center space-x-2 flex-1 min-w-0">
            <Icon 
              name={getTypeIcon(response?.type)} 
              size={16} 
              className={getTypeColor(response?.type)}
            />
            <h3 className="text-sm font-medium text-card-foreground truncate">
              {response?.title}
            </h3>
          </div>
          
          <div className="flex items-center space-x-1 ml-2">
            {response?.favorite && (
              <Icon name="Heart" size={12} className="text-error fill-current" />
            )}
            <span className="text-xs text-muted-foreground">
              {formatDate(response?.createdAt)}
            </span>
          </div>
        </div>

        {/* Content Preview */}
        <p className="text-xs text-muted-foreground mb-3 line-clamp-3">
          {response?.type === 'media' ? response?.description : truncateContent(response?.content, 80)}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {response?.tags?.slice(0, 2)?.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
            >
              {tag}
            </span>
          ))}
          {response?.tags?.length > 2 && (
            <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
              +{response?.tags?.length - 2}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className={`
          flex items-center justify-between transition-all duration-200
          ${isHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-2'}
        `}>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => handleActionClick(e, () => onCopy(response))}
              className="p-1 hover:bg-muted/50 rounded-full"
              title="Copy content"
            >
              <Icon name="Copy" size={12} className="text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => handleActionClick(e, () => onShare(response))}
              className="p-1 hover:bg-muted/50 rounded-full"
              title="Share response"
            >
              <Icon name="Share2" size={12} className="text-muted-foreground" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => handleActionClick(e, () => onFavorite(response))}
            className="p-1 hover:bg-muted/50 rounded-full"
            title={response?.favorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Icon 
              name="Heart" 
              size={12} 
              className={response?.favorite ? "text-error fill-current" : "text-muted-foreground"}
            />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResponseCard;
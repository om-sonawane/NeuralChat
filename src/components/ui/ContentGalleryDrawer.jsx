import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const ContentGalleryDrawer = ({ 
  isOpen = false, 
  onClose = () => {}, 
  onContentSelect = () => {},
  className = ""
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Mock gallery data
  const [galleryItems] = useState([
    {
      id: 1,
      type: 'text',
      title: 'Creative Writing Prompt',
      content: 'Write a story about a world where colors have sounds...',
      category: 'creative',
      timestamp: '2025-08-06T10:30:00Z',
      tags: ['writing', 'creative', 'prompt'],
      favorite: true
    },
    {
      id: 2,
      type: 'code',
      title: 'React Component Example',
      content: 'const MyComponent = () => {\n  return <div>Hello World</div>;\n};',
      category: 'code',
      timestamp: '2025-08-06T09:15:00Z',
      tags: ['react', 'javascript', 'component'],
      favorite: false
    },
    {
      id: 3,
      type: 'analysis',
      title: 'Market Analysis Summary',
      content: 'The current market trends show significant growth in AI sector...',
      category: 'business',
      timestamp: '2025-08-06T08:45:00Z',
      tags: ['analysis', 'market', 'business'],
      favorite: true
    },
    {
      id: 4,
      type: 'image',
      title: 'Generated Artwork',
      content: '/assets/images/generated-art-1.jpg',
      category: 'creative',
      timestamp: '2025-08-05T16:20:00Z',
      tags: ['art', 'generated', 'visual'],
      favorite: false
    },
    {
      id: 5,
      type: 'text',
      title: 'Recipe Suggestion',
      content: 'Cosmic Smoothie Bowl: Blend blueberries, banana, and spirulina...',
      category: 'lifestyle',
      timestamp: '2025-08-05T14:10:00Z',
      tags: ['recipe', 'healthy', 'food'],
      favorite: true
    }
  ]);

  const categories = [
    { id: 'all', label: 'All', icon: 'Grid3X3' },
    { id: 'creative', label: 'Creative', icon: 'Palette' },
    { id: 'code', label: 'Code', icon: 'Code' },
    { id: 'business', label: 'Business', icon: 'TrendingUp' },
    { id: 'lifestyle', label: 'Lifestyle', icon: 'Heart' }
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const filteredItems = galleryItems?.filter(item => {
    const matchesSearch = item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         item?.content?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         item?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || item?.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleItemSelect = (item) => {
    onContentSelect(item);
    onClose();
  };

  const toggleFavorite = (itemId) => {
    // In a real app, this would update the backend
    console.log('Toggle favorite for item:', itemId);
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'text': return 'FileText';
      case 'code': return 'Code';
      case 'analysis': return 'BarChart3';
      case 'image': return 'Image';
      default: return 'File';
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-40 flex items-end md:items-center md:justify-end animate-fade-in"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      {/* Gallery Drawer */}
      <div className={`
        relative w-full md:w-96 h-[70vh] md:h-full md:max-h-[80vh]
        bg-card border-t md:border-l md:border-t-0 border-border
        shadow-cosmic-xl animate-slide-up md:animate-slide-left
        rounded-t-organic-lg md:rounded-l-organic-lg md:rounded-t-none
        overflow-hidden ${className}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-organic bg-accent/20 flex items-center justify-center">
              <Icon name="Images" size={18} className="text-accent" />
            </div>
            <h2 className="text-fluid-lg font-semibold text-card-foreground">
              Response Gallery
            </h2>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="p-2 rounded-organic hover:bg-muted/50"
            >
              <Icon 
                name={viewMode === 'grid' ? 'List' : 'Grid3X3'} 
                size={18} 
                className="text-muted-foreground" 
              />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="p-2 rounded-organic hover:bg-muted/50"
            >
              <Icon name="X" size={20} className="text-muted-foreground" />
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="p-4 border-b border-border space-y-4">
          <Input
            type="search"
            placeholder="Search responses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full"
          />
          
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories?.map((category) => (
              <Button
                key={category?.id}
                variant="ghost"
                size="sm"
                onClick={() => setSelectedCategory(category?.id)}
                className={`
                  flex items-center space-x-2 px-3 py-2 rounded-organic whitespace-nowrap
                  ${selectedCategory === category?.id 
                    ? 'bg-primary/20 text-primary border border-primary/30' :'hover:bg-muted/50 text-muted-foreground'
                  }
                `}
              >
                <Icon 
                  name={category?.icon} 
                  size={16} 
                  className={selectedCategory === category?.id ? 'text-primary' : 'text-muted-foreground'}
                />
                <span className="text-sm font-medium">{category?.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {filteredItems?.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Icon name="Search" size={48} className="text-muted-foreground mb-4" />
              <h3 className="text-fluid-base font-medium text-card-foreground mb-2">
                No results found
              </h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className={`
              ${viewMode === 'grid' ?'grid grid-cols-1 gap-4' :'space-y-3'
              }
            `}>
              {filteredItems?.map((item) => (
                <div
                  key={item?.id}
                  className={`
                    group bg-muted/20 border border-border rounded-organic-lg
                    hover:bg-muted/40 hover:border-accent/30 hover:shadow-glow-accent
                    transition-all duration-200 cursor-pointer
                    ${viewMode === 'list' ? 'p-4' : 'p-3'}
                  `}
                  onClick={() => handleItemSelect(item)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={getTypeIcon(item?.type)} 
                        size={16} 
                        className="text-muted-foreground" 
                      />
                      <h4 className="text-sm font-medium text-card-foreground truncate">
                        {item?.title}
                      </h4>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e?.stopPropagation();
                        toggleFavorite(item?.id);
                      }}
                      className="p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Icon 
                        name={item?.favorite ? "Heart" : "Heart"} 
                        size={14} 
                        className={item?.favorite ? "text-error fill-current" : "text-muted-foreground"}
                      />
                    </Button>
                  </div>
                  
                  <p className={`
                    text-xs text-muted-foreground mb-3
                    ${viewMode === 'grid' ? 'line-clamp-2' : 'line-clamp-1'}
                  `}>
                    {item?.type === 'image' ? 'Generated image content' : item?.content}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {item?.tags?.slice(0, 2)?.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                      {item?.tags?.length > 2 && (
                        <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                          +{item?.tags?.length - 2}
                        </span>
                      )}
                    </div>
                    
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(item?.timestamp)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentGalleryDrawer;
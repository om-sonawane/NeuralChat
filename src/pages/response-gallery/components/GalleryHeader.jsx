import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const GalleryHeader = ({ 
  searchQuery, 
  onSearchChange, 
  viewMode, 
  onViewModeChange,
  sortBy,
  onSortChange,
  totalItems 
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'type', label: 'Content Type' },
    { value: 'relevance', label: 'Most Relevant' }
  ];

  const viewModeOptions = [
    { icon: 'Grid3X3', mode: 'grid', tooltip: 'Grid View' },
    { icon: 'List', mode: 'list', tooltip: 'List View' },
    { icon: 'LayoutGrid', mode: 'masonry', tooltip: 'Masonry View' }
  ];

  return (
    <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-cosmic border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Title Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-organic bg-gradient-to-br from-accent to-primary flex items-center justify-center shadow-cosmic">
                <Icon name="Images" size={22} color="white" strokeWidth={2.5} />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-fluid-2xl font-bold text-foreground tracking-tight">
                Response Gallery
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {totalItems} saved responses • Curated AI-generated content
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="text-center">
              <div className="text-fluid-lg font-semibold text-accent">
                {Math.floor(totalItems * 0.4)}
              </div>
              <div className="text-xs text-muted-foreground">Interactive</div>
            </div>
            <div className="text-center">
              <div className="text-fluid-lg font-semibold text-primary">
                {Math.floor(totalItems * 0.3)}
              </div>
              <div className="text-xs text-muted-foreground">Charts</div>
            </div>
            <div className="text-center">
              <div className="text-fluid-lg font-semibold text-secondary">
                {Math.floor(totalItems * 0.3)}
              </div>
              <div className="text-xs text-muted-foreground">Text</div>
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <div className={`
              relative transition-all duration-300 
              ${isSearchFocused ? 'transform scale-105 shadow-glow-accent' : ''}
            `}>
              <Input
                type="search"
                placeholder="Search responses, topics, or content..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e?.target?.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="pl-10 pr-4 py-3 w-full bg-card/50 border-border rounded-organic-lg"
              />
              <Icon 
                name="Search" 
                size={18} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-muted/50 rounded-full"
                >
                  <Icon name="X" size={16} className="text-muted-foreground" />
                </Button>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-3">
            {/* Sort Dropdown */}
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={onSortChange}
              placeholder="Sort by..."
              className="min-w-[140px]"
            />

            {/* View Mode Toggle */}
            <div className="flex items-center bg-card/50 border border-border rounded-organic p-1">
              {viewModeOptions?.map((option) => (
                <Button
                  key={option?.mode}
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewModeChange(option?.mode)}
                  className={`
                    p-2 rounded-organic transition-all duration-200
                    ${viewMode === option?.mode 
                      ? 'bg-primary text-primary-foreground shadow-cosmic' 
                      : 'hover:bg-muted/50 text-muted-foreground'
                    }
                  `}
                  title={option?.tooltip}
                >
                  <Icon 
                    name={option?.icon} 
                    size={16} 
                    className="transition-colors duration-200"
                  />
                </Button>
              ))}
            </div>

            {/* Filter Button */}
            <Button
              variant="outline"
              size="sm"
              className="px-3 py-2 border-border hover:border-accent/50 hover:shadow-glow-accent"
            >
              <Icon name="Filter" size={16} className="mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryHeader;
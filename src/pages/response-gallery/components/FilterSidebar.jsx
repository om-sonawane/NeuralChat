import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFiltersChange,
  className = ""
}) => {
  const [expandedSections, setExpandedSections] = useState({
    contentType: true,
    dateRange: true,
    tags: true,
    conversation: false
  });

  const contentTypes = [
    { id: 'text', label: 'Text Responses', icon: 'FileText', count: 45 },
    { id: 'interactive', label: 'Interactive Components', icon: 'MousePointer', count: 23 },
    { id: 'charts', label: 'Charts & Graphs', icon: 'BarChart3', count: 18 },
    { id: 'code', label: 'Code Snippets', icon: 'Code', count: 12 },
    { id: 'media', label: 'Media Content', icon: 'Image', count: 8 }
  ];

  const dateRanges = [
    { id: 'today', label: 'Today', count: 5 },
    { id: 'week', label: 'This Week', count: 23 },
    { id: 'month', label: 'This Month', count: 67 },
    { id: 'quarter', label: 'Last 3 Months', count: 89 },
    { id: 'all', label: 'All Time', count: 106 }
  ];

  const popularTags = [
    { id: 'creative', label: 'Creative', count: 34 },
    { id: 'business', label: 'Business', count: 28 },
    { id: 'technical', label: 'Technical', count: 25 },
    { id: 'analysis', label: 'Analysis', count: 19 },
    { id: 'brainstorming', label: 'Brainstorming', count: 16 },
    { id: 'research', label: 'Research', count: 14 }
  ];

  const conversations = [
    { id: 'conv1', label: 'Project Planning Session', date: '2025-08-06', count: 12 },
    { id: 'conv2', label: 'Creative Brainstorming', date: '2025-08-05', count: 8 },
    { id: 'conv3', label: 'Technical Discussion', date: '2025-08-04', count: 15 },
    { id: 'conv4', label: 'Market Analysis', date: '2025-08-03', count: 6 }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleFilterChange = (category, value, checked) => {
    const currentFilters = filters?.[category] || [];
    const newFilters = checked 
      ? [...currentFilters, value]
      : currentFilters?.filter(item => item !== value);
    
    onFiltersChange({
      ...filters,
      [category]: newFilters
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      contentType: [],
      dateRange: [],
      tags: [],
      conversation: []
    });
  };

  const getActiveFilterCount = () => {
    return Object.values(filters)?.reduce((total, filterArray) => total + filterArray?.length, 0);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Mobile Backdrop */}
      <div 
        className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40 md:hidden"
        onClick={onClose}
      />
      {/* Sidebar */}
      <div className={`
        fixed md:sticky top-16 left-0 z-50 md:z-30
        w-80 h-[calc(100vh-4rem)] bg-card border-r border-border
        shadow-cosmic-lg md:shadow-none
        animate-slide-right md:animate-none
        overflow-y-auto ${className}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="Filter" size={20} className="text-primary" />
            <h3 className="text-fluid-base font-semibold text-card-foreground">
              Filters
            </h3>
            {getActiveFilterCount() > 0 && (
              <span className="px-2 py-1 text-xs bg-accent text-accent-foreground rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-xs px-2 py-1 text-muted-foreground hover:text-foreground"
            >
              Clear All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="p-1 md:hidden"
            >
              <Icon name="X" size={18} className="text-muted-foreground" />
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-6">
          {/* Content Type Filter */}
          <div>
            <Button
              variant="ghost"
              onClick={() => toggleSection('contentType')}
              className="w-full justify-between p-2 hover:bg-muted/50 rounded-organic"
            >
              <span className="text-sm font-medium text-card-foreground">Content Type</span>
              <Icon 
                name={expandedSections?.contentType ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="text-muted-foreground" 
              />
            </Button>
            
            {expandedSections?.contentType && (
              <div className="mt-3 space-y-2">
                {contentTypes?.map((type) => (
                  <div key={type?.id} className="flex items-center justify-between">
                    <Checkbox
                      label={
                        <div className="flex items-center space-x-2">
                          <Icon name={type?.icon} size={14} className="text-muted-foreground" />
                          <span className="text-sm">{type?.label}</span>
                        </div>
                      }
                      checked={filters?.contentType?.includes(type?.id) || false}
                      onChange={(e) => handleFilterChange('contentType', type?.id, e?.target?.checked)}
                    />
                    <span className="text-xs text-muted-foreground">{type?.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Date Range Filter */}
          <div>
            <Button
              variant="ghost"
              onClick={() => toggleSection('dateRange')}
              className="w-full justify-between p-2 hover:bg-muted/50 rounded-organic"
            >
              <span className="text-sm font-medium text-card-foreground">Date Range</span>
              <Icon 
                name={expandedSections?.dateRange ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="text-muted-foreground" 
              />
            </Button>
            
            {expandedSections?.dateRange && (
              <div className="mt-3 space-y-2">
                {dateRanges?.map((range) => (
                  <div key={range?.id} className="flex items-center justify-between">
                    <Checkbox
                      label={range?.label}
                      checked={filters?.dateRange?.includes(range?.id) || false}
                      onChange={(e) => handleFilterChange('dateRange', range?.id, e?.target?.checked)}
                    />
                    <span className="text-xs text-muted-foreground">{range?.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tags Filter */}
          <div>
            <Button
              variant="ghost"
              onClick={() => toggleSection('tags')}
              className="w-full justify-between p-2 hover:bg-muted/50 rounded-organic"
            >
              <span className="text-sm font-medium text-card-foreground">Popular Tags</span>
              <Icon 
                name={expandedSections?.tags ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="text-muted-foreground" 
              />
            </Button>
            
            {expandedSections?.tags && (
              <div className="mt-3 space-y-2">
                {popularTags?.map((tag) => (
                  <div key={tag?.id} className="flex items-center justify-between">
                    <Checkbox
                      label={tag?.label}
                      checked={filters?.tags?.includes(tag?.id) || false}
                      onChange={(e) => handleFilterChange('tags', tag?.id, e?.target?.checked)}
                    />
                    <span className="text-xs text-muted-foreground">{tag?.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Conversation Filter */}
          <div>
            <Button
              variant="ghost"
              onClick={() => toggleSection('conversation')}
              className="w-full justify-between p-2 hover:bg-muted/50 rounded-organic"
            >
              <span className="text-sm font-medium text-card-foreground">Conversations</span>
              <Icon 
                name={expandedSections?.conversation ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="text-muted-foreground" 
              />
            </Button>
            
            {expandedSections?.conversation && (
              <div className="mt-3 space-y-2">
                {conversations?.map((conv) => (
                  <div key={conv?.id} className="flex items-center justify-between">
                    <Checkbox
                      label={
                        <div className="flex flex-col">
                          <span className="text-sm">{conv?.label}</span>
                          <span className="text-xs text-muted-foreground">{conv?.date}</span>
                        </div>
                      }
                      checked={filters?.conversation?.includes(conv?.id) || false}
                      onChange={(e) => handleFilterChange('conversation', conv?.id, e?.target?.checked)}
                    />
                    <span className="text-xs text-muted-foreground">{conv?.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;
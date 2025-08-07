import React, { useState, useEffect, useRef } from 'react';
import ResponseCard from './ResponseCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GalleryGrid = ({ 
  responses, 
  viewMode, 
  loading, 
  onLoadMore, 
  hasMore,
  onResponseSelect,
  onResponseCopy,
  onResponseShare,
  onResponseFavorite,
  className = ""
}) => {
  const [visibleResponses, setVisibleResponses] = useState([]);
  const [page, setPage] = useState(1);
  const observerRef = useRef();
  const loadingRef = useRef();

  const ITEMS_PER_PAGE = 12;

  useEffect(() => {
    // Reset when responses change
    setVisibleResponses(responses?.slice(0, ITEMS_PER_PAGE));
    setPage(1);
  }, [responses]);

  useEffect(() => {
    // Infinite scroll observer
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMoreItems();
        }
      },
      { threshold: 0.1 }
    );

    if (loadingRef?.current) {
      observer?.observe(loadingRef?.current);
    }

    return () => observer?.disconnect();
  }, [hasMore, loading]);

  const loadMoreItems = () => {
    const nextPage = page + 1;
    const startIndex = (nextPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const newItems = responses?.slice(startIndex, endIndex);
    
    if (newItems?.length > 0) {
      setVisibleResponses(prev => [...prev, ...newItems]);
      setPage(nextPage);
    }
    
    if (onLoadMore) {
      onLoadMore();
    }
  };

  const getGridClasses = () => {
    switch (viewMode) {
      case 'list':
        return 'space-y-4';
      case 'masonry':
        return 'columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4';
      case 'grid':
      default:
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4';
    }
  };

  const getCardClasses = (index) => {
    if (viewMode === 'masonry') {
      return 'break-inside-avoid mb-4';
    }
    return '';
  };

  if (responses?.length === 0 && !loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-organic bg-muted/20 flex items-center justify-center mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-fluid-lg font-medium text-card-foreground mb-2">
          No responses found
        </h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Try adjusting your search terms or filters to find the content you're looking for.
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => window.location.href = '/main-chat-interface'}
        >
          <Icon name="Plus" size={16} className="mr-2" />
          Create New Response
        </Button>
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      {/* Grid Container */}
      <div className={getGridClasses()}>
        {visibleResponses?.map((response, index) => (
          <ResponseCard
            key={response?.id}
            response={response}
            viewMode={viewMode}
            onSelect={onResponseSelect}
            onCopy={onResponseCopy}
            onShare={onResponseShare}
            onFavorite={onResponseFavorite}
            className={getCardClasses(index)}
          />
        ))}
      </div>
      {/* Loading Indicator */}
      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-muted-foreground">Loading more responses...</span>
          </div>
        </div>
      )}
      {/* Load More Trigger */}
      {hasMore && !loading && (
        <div ref={loadingRef} className="h-4" />
      )}
      {/* End of Results */}
      {!hasMore && visibleResponses?.length > 0 && (
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <Icon name="CheckCircle" size={24} className="text-accent mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              You've reached the end of your response gallery
            </p>
          </div>
        </div>
      )}
      {/* Quick Stats */}
      {visibleResponses?.length > 0 && (
        <div className="mt-8 p-4 bg-card/30 border border-border rounded-organic-lg">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Showing {visibleResponses?.length} of {responses?.length} responses
            </span>
            <div className="flex items-center space-x-4">
              <span>
                {responses?.filter(r => r?.favorite)?.length} favorites
              </span>
              <span>
                {new Set(responses.flatMap(r => r.tags))?.size} unique tags
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;
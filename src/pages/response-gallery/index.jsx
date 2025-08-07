import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import FloatingNavigationHub from '../../components/ui/FloatingNavigationHub';
import GalleryHeader from './components/GalleryHeader';
import FilterSidebar from './components/FilterSidebar';
import GalleryGrid from './components/GalleryGrid';
import ResponsePreviewModal from './components/ResponsePreviewModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ResponseGallery = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedResponse, setSelectedResponse] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [floatingNavExpanded, setFloatingNavExpanded] = useState(false);

  const [filters, setFilters] = useState({
    contentType: [],
    dateRange: [],
    tags: [],
    conversation: []
  });

  // Mock responses data
  const [allResponses] = useState([
    {
      id: 1,
      title: "Creative Writing Prompt Analysis",
      content: `Write a story about a world where colors have sounds and music creates visual patterns in the sky. The protagonist discovers they can paint melodies and compose symphonies with their brush.\n\nThis unique synesthetic world offers endless possibilities for storytelling, where artists become musicians and musicians become painters. The narrative could explore themes of creativity, perception, and the interconnectedness of the senses.`,
      type: "text",
      tags: ["creative", "writing", "synesthesia", "storytelling"],
      createdAt: "2025-08-06T14:30:00Z",
      favorite: true,
      conversationId: "conv_001",
      conversationTitle: "Creative Brainstorming Session",
      views: 23,
      copies: 5
    },
    {
      id: 2,
      title: "React Component Architecture",
      content: `const InteractiveCard = ({ data, onAction }) => {\n  const [isHovered, setIsHovered] = useState(false);\n  const [isExpanded, setIsExpanded] = useState(false);\n\n  return (\n    <div \n      className="card-container"\n      onMouseEnter={() => setIsHovered(true)}\n      onMouseLeave={() => setIsHovered(false)}\n    >\n      <CardHeader title={data.title} />\n      <CardContent \n        content={data.content}\n        expanded={isExpanded}\n      />\n      <CardActions \n        visible={isHovered}\n        onExpand={() => setIsExpanded(!isExpanded)}\n        onAction={onAction}\n      />\n    </div>\n  );\n};`,
      type: "code",
      tags: ["react", "javascript", "component", "frontend"],
      createdAt: "2025-08-06T12:15:00Z",
      favorite: false,
      conversationId: "conv_002",
      conversationTitle: "Technical Architecture Discussion",
      views: 45,
      copies: 12
    },
    {
      id: 3,
      title: "Market Growth Analysis Dashboard",
      content: "Comprehensive analysis showing 34% growth in AI sector with detailed breakdown by market segments, geographic regions, and investment patterns. Key insights include emerging trends in machine learning applications and projected market expansion through 2026.",
      type: "charts",
      tags: ["analysis", "market", "business", "growth"],
      createdAt: "2025-08-06T10:45:00Z",
      favorite: true,
      conversationId: "conv_003",
      conversationTitle: "Business Strategy Planning",
      views: 67,
      copies: 8
    },
    {
      id: 4,
      title: "Interactive Quiz Component",
      content: "Dynamic quiz interface with real-time scoring, progress tracking, and adaptive difficulty adjustment based on user performance. Features smooth animations and engaging micro-interactions.",
      type: "interactive",
      tags: ["interactive", "quiz", "education", "engagement"],
      createdAt: "2025-08-06T09:20:00Z",
      favorite: false,
      conversationId: "conv_004",
      conversationTitle: "Educational Tool Development",
      views: 34,
      copies: 7
    },
    {
      id: 5,
      title: "Cosmic Landscape Artwork",
      content: "/assets/images/cosmic-landscape.jpg",
      preview: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      description: "A breathtaking cosmic landscape featuring nebulae, distant galaxies, and ethereal light patterns that seem to dance across the infinite expanse of space.",
      type: "media",
      tags: ["art", "cosmic", "visual", "generated"],
      createdAt: "2025-08-05T16:30:00Z",
      favorite: true,
      conversationId: "conv_005",
      conversationTitle: "Visual Art Creation",
      views: 89,
      copies: 15
    },
    {
      id: 6,
      title: "Healthy Recipe Collection",
      content: `Cosmic Smoothie Bowl Recipe:\n\nIngredients:\n- 1 cup frozen blueberries\n- 1 banana\n- 1 tsp spirulina powder\n- 1/2 cup coconut milk\n- 1 tbsp chia seeds\n- Fresh berries for topping\n\nInstructions:\n1. Blend frozen ingredients until smooth\n2. Pour into bowl\n3. Add toppings in artistic patterns\n4. Enjoy your cosmic creation!\n\nThis nutrient-rich bowl provides antioxidants, omega-3 fatty acids, and natural energy to fuel your day.`,
      type: "text",
      tags: ["recipe", "healthy", "nutrition", "lifestyle"],
      createdAt: "2025-08-05T14:10:00Z",
      favorite: false,
      conversationId: "conv_006",
      conversationTitle: "Wellness and Nutrition",
      views: 56,
      copies: 18
    },
    {
      id: 7,
      title: "API Integration Pattern",
      content: `// Custom hook for API calls with error handling\nconst useApiCall = (endpoint, options = {}) => {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(false);\n  const [error, setError] = useState(null);\n\n  const fetchData = useCallback(async () => {\n    setLoading(true);\n    setError(null);\n    \n    try {\n      const response = await fetch(endpoint, {\n        headers: {\n          'Content-Type': 'application/json',\n          ...options.headers\n        },\n        ...options\n      });\n      \n      if (!response.ok) {\n        throw new Error(\`HTTP error! status: \${response.status}\`);\n      }\n      \n      const result = await response.json();\n      setData(result);\n    } catch (err) {\n      setError(err.message);\n    } finally {\n      setLoading(false);\n    }\n  }, [endpoint, options]);\n\n  return { data, loading, error, refetch: fetchData };\n};`,
      type: "code",
      tags: ["api", "react", "hooks", "error-handling"],
      createdAt: "2025-08-05T11:25:00Z",
      favorite: true,
      conversationId: "conv_007",
      conversationTitle: "API Architecture Discussion",
      views: 78,
      copies: 22
    },
    {
      id: 8,
      title: "User Engagement Metrics",
      content: "Detailed analysis of user engagement patterns showing 67% increase in session duration, 45% improvement in feature adoption, and 23% growth in user retention over the past quarter.",
      type: "charts",
      tags: ["metrics", "engagement", "analytics", "performance"],
      createdAt: "2025-08-05T08:40:00Z",
      favorite: false,
      conversationId: "conv_008",
      conversationTitle: "Product Analytics Review",
      views: 43,
      copies: 6
    }
  ]);

  const [filteredResponses, setFilteredResponses] = useState(allResponses);

  useEffect(() => {
    filterAndSortResponses();
  }, [searchQuery, filters, sortBy, allResponses]);

  const filterAndSortResponses = () => {
    let filtered = [...allResponses];

    // Apply search filter
    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(response => 
        response?.title?.toLowerCase()?.includes(query) ||
        response?.content?.toLowerCase()?.includes(query) ||
        response?.tags?.some(tag => tag?.toLowerCase()?.includes(query))
      );
    }

    // Apply content type filter
    if (filters?.contentType?.length > 0) {
      filtered = filtered?.filter(response => 
        filters?.contentType?.includes(response?.type)
      );
    }

    // Apply date range filter
    if (filters?.dateRange?.length > 0) {
      const now = new Date();
      filtered = filtered?.filter(response => {
        const responseDate = new Date(response.createdAt);
        return filters?.dateRange?.some(range => {
          switch (range) {
            case 'today':
              return responseDate?.toDateString() === now?.toDateString();
            case 'week':
              const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
              return responseDate >= weekAgo;
            case 'month':
              const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
              return responseDate >= monthAgo;
            case 'quarter':
              const quarterAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
              return responseDate >= quarterAgo;
            case 'all':
              return true;
            default:
              return true;
          }
        });
      });
    }

    // Apply tags filter
    if (filters?.tags?.length > 0) {
      filtered = filtered?.filter(response =>
        filters?.tags?.some(tag => response?.tags?.includes(tag))
      );
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'type':
          return a?.type?.localeCompare(b?.type);
        case 'relevance':
          return (b?.views || 0) - (a?.views || 0);
        default:
          return 0;
      }
    });

    setFilteredResponses(filtered);
  };

  const handleResponseSelect = (response) => {
    setSelectedResponse(response);
    setShowPreviewModal(true);
  };

  const handleResponseCopy = async (response) => {
    try {
      await navigator.clipboard?.writeText(response?.content);
      // In a real app, show a toast notification
      console.log('Content copied to clipboard');
    } catch (err) {
      console.error('Failed to copy content:', err);
    }
  };

  const handleResponseShare = (response) => {
    if (navigator.share) {
      navigator.share({
        title: response?.title,
        text: response?.content?.substring(0, 100) + '...',
        url: window.location?.href
      });
    } else {
      // Fallback: copy link to clipboard
      navigator.clipboard?.writeText(window.location?.href);
      console.log('Link copied to clipboard');
    }
  };

  const handleResponseFavorite = (response) => {
    // In a real app, this would update the backend
    console.log('Toggle favorite for:', response?.id);
  };

  const handleInsertToChat = (response) => {
    // Navigate to chat with pre-filled content
    const chatUrl = `/main-chat-interface?insert=${encodeURIComponent(response?.content)}`;
    window.location.href = chatUrl;
  };

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  return (
    <>
      <Helmet>
        <title>Response Gallery - NeuralChat</title>
        <meta name="description" content="Browse and manage your AI-generated content collection with advanced filtering and search capabilities." />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="pt-16">
          {/* Gallery Header */}
          <GalleryHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalItems={allResponses?.length}
          />

          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex gap-6">
              {/* Filter Sidebar */}
              <div className="hidden lg:block w-80 flex-shrink-0">
                <div className="sticky top-32">
                  <FilterSidebar
                    isOpen={true}
                    filters={filters}
                    onFiltersChange={setFilters}
                  />
                </div>
              </div>

              {/* Main Gallery */}
              <div className="flex-1 min-w-0">
                {/* Mobile Filter Toggle */}
                <div className="lg:hidden mb-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(true)}
                    className="w-full justify-center"
                  >
                    <Icon name="Filter" size={16} className="mr-2" />
                    Show Filters
                    {Object.values(filters)?.some(arr => arr?.length > 0) && (
                      <span className="ml-2 px-2 py-1 text-xs bg-accent text-accent-foreground rounded-full">
                        {Object.values(filters)?.reduce((total, arr) => total + arr?.length, 0)}
                      </span>
                    )}
                  </Button>
                </div>

                {/* Gallery Grid */}
                <GalleryGrid
                  responses={filteredResponses}
                  viewMode={viewMode}
                  loading={loading}
                  hasMore={false}
                  onResponseSelect={handleResponseSelect}
                  onResponseCopy={handleResponseCopy}
                  onResponseShare={handleResponseShare}
                  onResponseFavorite={handleResponseFavorite}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Filter Sidebar */}
        <FilterSidebar
          isOpen={showFilters}
          onClose={() => setShowFilters(false)}
          filters={filters}
          onFiltersChange={setFilters}
        />

        {/* Response Preview Modal */}
        <ResponsePreviewModal
          response={selectedResponse}
          isOpen={showPreviewModal}
          onClose={() => setShowPreviewModal(false)}
          onCopy={handleResponseCopy}
          onShare={handleResponseShare}
          onFavorite={handleResponseFavorite}
          onInsertToChat={handleInsertToChat}
        />

        {/* Floating Navigation */}
        <FloatingNavigationHub
          isExpanded={floatingNavExpanded}
          onToggle={() => setFloatingNavExpanded(!floatingNavExpanded)}
          onNavigate={handleNavigation}
        />
      </div>
    </>
  );
};

export default ResponseGallery;
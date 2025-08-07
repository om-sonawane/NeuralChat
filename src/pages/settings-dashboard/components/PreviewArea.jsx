import React from 'react';
import Icon from '../../../components/AppIcon';

const PreviewArea = ({ 
  title = "Live Preview", 
  children, 
  isVisible = true,
  className = ""
}) => {
  if (!isVisible) return null;

  return (
    <div className={`bg-muted/20 border border-border rounded-organic-lg p-4 ${className}`}>
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Eye" size={16} className="text-accent" />
        <h4 className="text-sm font-medium text-card-foreground">
          {title}
        </h4>
      </div>
      
      <div className="bg-card rounded-organic border border-border p-4 min-h-[100px] flex items-center justify-center">
        {children || (
          <div className="text-center">
            <Icon name="Sparkles" size={32} className="text-muted-foreground mb-2 mx-auto" />
            <p className="text-sm text-muted-foreground">
              Preview will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviewArea;
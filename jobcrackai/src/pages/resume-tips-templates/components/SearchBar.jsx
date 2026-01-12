import React from 'react';
import Icon from '../../../components/AppIcon';

const SearchBar = ({ searchQuery, onSearchChange, placeholder = "Search tips, templates, and examples..." }) => {
  const handleClear = () => {
    onSearchChange('');
  };

  return (
    <div className="relative">
      <div className="relative">
        <Icon 
          name="Search" 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-micro"
        />
        {searchQuery && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-micro hover-scale rounded-md hover:bg-muted"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </div>
      
      {/* Search Suggestions */}
      {searchQuery && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-modal z-50">
          <div className="p-2">
            <div className="text-xs text-muted-foreground px-3 py-2">
              Popular searches:
            </div>
            {['ATS optimization', 'Modern templates', 'Tech resume', 'Entry level', 'Executive summary'].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => onSearchChange(suggestion)}
                className="w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-micro"
              >
                <Icon name="Search" size={14} className="inline mr-2 text-muted-foreground" />
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
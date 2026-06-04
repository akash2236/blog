import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchPanel({ 
  searchQuery, 
  setSearchQuery, 
  handleSearchSubmit, 
  handleClearSearch, 
  limit, 
  setLimit 
}) {
  return (
    <div className="glass-panel controls-panel">
      <h3 className="section-title">
        <Search size={18} color="#a855f7" />
        <span>Search & Filter</span>
      </h3>

      <form onSubmit={handleSearchSubmit} className="search-container">
        <Search className="search-icon" size={16} />
        <input
          type="text"
          placeholder="Search title, body, author..."
          className="input-glass search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button 
            type="button"
            onClick={handleClearSearch}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer'
            }}
          >
            <X size={14} />
          </button>
        )}
      </form>

      <div className="pagination-controls">
        <div className="pagination-header">
          <span>Display Limit</span>
          <div className="limit-select-container">
            <select 
              className="limit-select"
              value={limit}
              onChange={setLimit}
            >
              <option value="2">2 per page</option>
              <option value="5">5 per page</option>
              <option value="10">10 per page</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

function Header({ searchTerm, onSearchChange, onRefresh }) {
  return (
    <header className="header" role="banner">
      <div className="title">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#4CAF50"></rect>
          <path d="M7 12h10M7 8h10M7 16h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"></path>
        </svg>
        <div>
          <h1>E-Commerce Vendor Dashboard</h1>
          <div className="meta">Real-time products from Firestore — displays updates automatically</div>
        </div>
      </div>

      <div className="controls" role="region" aria-label="Controls">
        <input
          type="text"
          id="search-input"
          placeholder="Search products or vendors..."
          aria-label="Search products or vendors"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button id="refresh-btn" className="btn" title="Refresh" onClick={onRefresh}>
          Refresh
        </button>
      </div>
    </header>
  );
}

export default Header;

import React from 'react';
import { Layers, LogOut } from 'lucide-react';

export default function Header({ isAuthenticated, user, handleLogout }) {
  return (
    <header className="header-glass glass-panel">
      <div className="logo-container">
        <Layers className="logo-icon" size={26} color="#a855f7" />
        <h1 className="logo-text">Glassmorphic Blog Engine</h1>
      </div>
      
      {isAuthenticated && user && (
        <div className="profile-section">
          <div className="user-info">
            <img src={user.avatar} alt={user.name} className="user-avatar" />
            <div className="user-details">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.username} (Administrator)</span>
            </div>
          </div>
          <button className="btn-glass btn-glass-danger" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </header>
  );
}

import React from 'react';
import { User, Calendar, Clock, ArrowRight, Edit, Trash2 } from 'lucide-react';

export default function PostCard({ post, isSelected, onClick, onEdit, onDelete }) {
  return (
    <article 
      className="glass-panel glass-panel-interactive post-card"
      onClick={onClick}
      style={{ 
        cursor: 'pointer',
        borderColor: isSelected ? 'var(--color-primary)' : 'var(--glass-border)',
        boxShadow: isSelected ? '0 8px 32px 0 rgba(168, 85, 247, 0.15)' : 'var(--glass-shadow)'
      }}
    >
      <div className="post-meta">
        <span className="post-meta-item">
          <User size={12} color="#a855f7" />
          <span>{post.author}</span>
        </span>
        <span className="post-meta-item">
          <Calendar size={12} color="#06b6d4" />
          <span>{new Date(post.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
        </span>
        {post.updatedAt !== post.createdAt && (
          <span className="post-meta-item" title="Edited">
            <Clock size={12} color="#ec4899" />
            <span>Updated</span>
          </span>
        )}
      </div>

      <h3 className="post-title">{post.title}</h3>
      <p className="post-excerpt">{post.content}</p>

      <div className="post-actions">
        <span style={{ fontSize: '13px', color: 'var(--color-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span>Read Full Details</span>
          <ArrowRight size={12} />
        </span>

        <div className="post-management-buttons">
          <button 
            className="btn-glass" 
            style={{ padding: '6px 12px', fontSize: '12px' }}
            onClick={(e) => onEdit(post, e)}
          >
            <Edit size={12} />
            <span>Edit</span>
          </button>
          <button 
            className="btn-glass btn-glass-danger" 
            style={{ padding: '6px 12px', fontSize: '12px' }}
            onClick={(e) => onDelete(post.id, e)}
          >
            <Trash2 size={12} />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}

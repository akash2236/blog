import React from 'react';
import { X } from 'lucide-react';

export default function DeleteConfirmModal({ isOpen, onCancel, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel" style={{ maxWidth: '400px' }}>
        <div className="modal-header">
          <h3 className="modal-title">Delete Article</h3>
          <button className="modal-close" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          Are you sure you want to permanently delete this article? This action is destructive and cannot be undone.
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
          <button type="button" className="btn-glass" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn-glass btn-glass-danger" onClick={onConfirm}>
            Delete Destructively
          </button>
        </div>
      </div>
    </div>
  );
}

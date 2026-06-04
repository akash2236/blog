import React from 'react';
import { X, AlertCircle } from 'lucide-react';

export default function PostFormModal({ 
  isOpen, 
  formType, 
  formData, 
  setFormData, 
  formErrors, 
  onSubmit, 
  onClose 
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel">
        <div className="modal-header">
          <h3 className="modal-title">
            {formType === 'create' ? 'Publish New Article' : 'Modify Article'}
          </h3>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {formErrors.length > 0 && (
          <div className="validation-error-box">
            <div className="validation-error-title">
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertCircle size={16} />
                <span>Validation Constraints Failed</span>
              </span>
            </div>
            <ul className="validation-error-list">
              {formErrors.map((err, i) => <li key={i}>{err}</li>)}
            </ul>
          </div>
        )}

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="post-title">Article Title</label>
            <input
              id="post-title"
              type="text"
              placeholder="min. 5 characters"
              className="input-glass"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="post-author">Author Name</label>
            <input
              id="post-author"
              type="text"
              placeholder="Author"
              className="input-glass"
              value={formData.author}
              onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="post-content">Content Body</label>
            <textarea
              id="post-content"
              rows={6}
              placeholder="Write your article body (min. 20 characters)"
              className="input-glass"
              style={{ resize: 'vertical' }}
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
            <button type="button" className="btn-glass" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-glass btn-glass-primary">
              {formType === 'create' ? 'Publish Post' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { 
  Plus, 
  BookOpen, 
  User, 
  Calendar, 
  AlertCircle, 
  X, 
  RefreshCw, 
  Clock,
  ArrowRight,
  UserCheck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// Import modular components
import Header from './components/Header';
import Login from './components/Login';
import PostCard from './components/PostCard';
import PostFormModal from './components/PostFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import SearchPanel from './components/SearchPanel';
import ConsoleLogs from './components/ConsoleLogs';

const API_BASE_URL = 'http://localhost:5000/api';

export default function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('blog_auth_token');
  });
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('blog_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Login form state
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Blog Posts & Pagination State
  const [posts, setPosts] = useState([]);
  const [totalPosts, setTotalPosts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [searchQuery, setSearchQuery] = useState('');
  
  // UI & UX State
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formType, setFormType] = useState('create'); // 'create' | 'edit'
  const [formData, setFormData] = useState({ id: '', title: '', content: '', author: '' });
  const [formErrors, setFormErrors] = useState([]);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState(null);
  
  // Real-time API Logs (for display in mock terminal)
  const [logs, setLogs] = useState([
    { id: 1, timestamp: new Date().toLocaleTimeString(), method: 'SYSTEM', url: 'Bootstrapping Modular Dashboard...', status: 'READY', type: 'info' }
  ]);
  
  // Toasts
  const [toasts, setToasts] = useState([]);

  // Server availability check
  const [isServerOffline, setIsServerOffline] = useState(false);

  // Toast helper
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Log helper
  const addLog = (timestamp, method, url, status, detail = null) => {
    let logType = 'info';
    if (typeof status === 'number') {
      if (status >= 200 && status < 300) logType = 'success';
      else if (status >= 400) logType = 'error';
    } else if (status === 'PENDING') {
      logType = 'pending';
    }

    setLogs(prev => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        timestamp,
        method,
        url,
        status,
        detail,
        type: logType
      }
    ]);
  };

  // Core API Fetch Wrapper
  const apiCall = async (method, endpoint, body = null) => {
    const timestamp = new Date().toLocaleTimeString();
    const fullPath = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    addLog(timestamp, method, `/api${fullPath}`, 'PENDING');

    try {
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
        }
      };
      if (body) {
        options.body = JSON.stringify(body);
      }

      const response = await fetch(`${API_BASE_URL}${fullPath}`, options);
      const data = await response.json();

      if (!response.ok) {
        const errMsg = data.error || 'Request failed';
        const errDetails = data.details || null;
        addLog(timestamp, method, `/api${fullPath}`, response.status, errDetails || errMsg);
        throw { status: response.status, data };
      }

      addLog(timestamp, method, `/api${fullPath}`, response.status);
      setIsServerOffline(false);
      return data;
    } catch (err) {
      if (err.status) {
        throw err; // already logged
      }
      // Network/Server offline error
      addLog(timestamp, method, `/api${fullPath}`, 'OFFLINE', 'Could not connect to backend server');
      setIsServerOffline(true);
      throw { status: 503, data: { error: 'Backend server is offline' } };
    }
  };

  // Fetch Blog Posts with Pagination & Filtering
  const fetchPosts = async (page = currentPage, currentLimit = limit, search = searchQuery) => {
    setIsLoading(true);
    try {
      let query = `page=${page}&limit=${currentLimit}`;
      if (search.trim()) {
        query += `&search=${encodeURIComponent(search.trim())}`;
      }
      
      const response = await apiCall('GET', `/posts?${query}`);
      setPosts(response.posts);
      setTotalPosts(response.totalPosts);
      setTotalPages(response.totalPages);
      setCurrentPage(response.currentPage);
    } catch (err) {
      setPosts([]);
      if (err.data && err.data.error) {
        addToast(err.data.error, 'error');
      } else {
        addToast('Failed to load posts', 'error');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Run on mount & when pagination dependencies change
  useEffect(() => {
    if (isAuthenticated) {
      fetchPosts(currentPage, limit);
    }
  }, [currentPage, limit, isAuthenticated]);

  // Search handlers
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchPosts(1, limit, searchQuery);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
    fetchPosts(1, limit, '');
  };

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const response = await apiCall('POST', '/login', loginData);
      
      localStorage.setItem('blog_auth_token', response.token);
      localStorage.setItem('blog_user', JSON.stringify(response.user));
      
      setUser(response.user);
      setIsAuthenticated(true);
      addToast('Welcome back! Login successful.', 'success');
    } catch (err) {
      setLoginError(err.data?.error || 'Login failed. Please check your credentials.');
      addToast('Authentication failed', 'error');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('blog_auth_token');
    localStorage.removeItem('blog_user');
    setIsAuthenticated(false);
    setUser(null);
    setPosts([]);
    setSelectedPost(null);
    addToast('You have logged out successfully', 'info');
  };

  // Fill credentials helper
  const handleAutoFillCredentials = () => {
    setLoginData({
      username: 'admin',
      password: 'password123'
    });
    addToast('Credentials pre-filled! Click Login.', 'info');
  };

  // Open Create Form Modal
  const openCreateModal = () => {
    setFormType('create');
    setFormData({
      id: '',
      title: '',
      content: '',
      author: user ? user.name : 'Alex Developer'
    });
    setFormErrors([]);
    setIsFormOpen(true);
  };

  // Open Edit Form Modal
  const openEditModal = (post, e) => {
    e.stopPropagation();
    setFormType('edit');
    setFormData({
      id: post.id,
      title: post.title,
      content: post.content,
      author: post.author
    });
    setFormErrors([]);
    setIsFormOpen(true);
  };

  // Submit Create or Edit Post
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormErrors([]);

    try {
      if (formType === 'create') {
        await apiCall('POST', '/posts', {
          title: formData.title,
          content: formData.content,
          author: formData.author
        });
        addToast('Blog post created successfully!', 'success');
      } else {
        await apiCall('PUT', `/posts/${formData.id}`, {
          title: formData.title,
          content: formData.content,
          author: formData.author
        });
        addToast('Blog post updated successfully!', 'success');
      }

      setIsFormOpen(false);
      fetchPosts(currentPage, limit);
      if (selectedPost && selectedPost.id === formData.id) {
        const updatedDetail = await apiCall('GET', `/posts/${formData.id}`);
        setSelectedPost(updatedDetail);
      }
    } catch (err) {
      if (err.data && err.data.details) {
        setFormErrors(err.data.details);
      } else if (err.data && err.data.error) {
        setFormErrors([err.data.error]);
      } else {
        setFormErrors(['An unexpected error occurred.']);
      }
      addToast('Validation failed', 'error');
    }
  };

  // Delete Post Flow
  const triggerDeleteConfirm = (id, e) => {
    e.stopPropagation();
    setPostToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const executeDelete = async () => {
    if (!postToDelete) return;

    try {
      await apiCall('DELETE', `/posts/${postToDelete}`);
      addToast('Post deleted successfully', 'success');
      setIsDeleteConfirmOpen(false);
      setPostToDelete(null);

      if (selectedPost && selectedPost.id === postToDelete) {
        setSelectedPost(null);
      }

      const isLastItemOnPage = posts.length === 1;
      const targetPage = isLastItemOnPage && currentPage > 1 ? currentPage - 1 : currentPage;
      
      setCurrentPage(targetPage);
      fetchPosts(targetPage, limit);
    } catch (err) {
      addToast(err.data?.error || 'Failed to delete post', 'error');
    }
  };

  // View post details
  const viewPostDetails = async (id) => {
    try {
      const detailedPost = await apiCall('GET', `/posts/${id}`);
      setSelectedPost(detailedPost);
    } catch (err) {
      addToast(err.data?.error || 'Failed to load post details', 'error');
    }
  };

  return (
    <div className="app-container">
      {/* Background Glow Blobs */}
      <div className="glow-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type} glass-panel`}>
            {toast.type === 'error' ? <AlertCircle size={16} /> : <UserCheck size={16} />}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Main Header */}
      <Header 
        isAuthenticated={isAuthenticated} 
        user={user} 
        handleLogout={handleLogout} 
      />

      {!isAuthenticated ? (
        /* Login screen */
        <Login 
          loginData={loginData}
          setLoginData={setLoginData}
          handleLogin={handleLogin}
          loginError={loginError}
          isLoggingIn={isLoggingIn}
          handleAutoFillCredentials={handleAutoFillCredentials}
        />
      ) : (
        /* Main Dashboard application */
        <div className="main-content">
          {/* Main Left - Posts Section */}
          <main className="posts-section">
            
            {/* Server Offline Alert Banner */}
            {isServerOffline && (
              <div className="validation-error-box" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <AlertCircle size={24} style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 600, color: '#f43f5e' }}>Backend Server Offline</div>
                    <div style={{ fontSize: '12px' }}>API requests are failing. Please start the Express server by running <code>npm run start</code> or <code>npm run dev</code> inside the backend folder.</div>
                  </div>
                </div>
                <button className="btn-glass btn-glass-primary" onClick={() => fetchPosts(currentPage, limit)} style={{ padding: '8px 12px', fontSize: '12px' }}>
                  <RefreshCw size={12} />
                  <span>Retry Connection</span>
                </button>
              </div>
            )}

            <div className="posts-header">
              <h2 className="section-title">
                <BookOpen size={20} color="#06b6d4" />
                <span>Publications Console ({totalPosts} total)</span>
              </h2>
              <button className="btn-glass btn-glass-primary" onClick={openCreateModal}>
                <Plus size={16} />
                <span>Create New Post</span>
              </button>
            </div>

            {isLoading ? (
              <div className="glass-panel state-panel">
                <div className="spinner" style={{ width: '36px', height: '36px', borderLeftColor: '#a855f7' }}></div>
                <div className="state-title" style={{ marginTop: '12px' }}>Querying API endpoints...</div>
              </div>
            ) : posts.length === 0 ? (
              <div className="glass-panel state-panel">
                <AlertCircle size={40} color="#a855f7" />
                <div className="state-title">No Publications Found</div>
                <div className="state-desc">
                  There are no blog posts fitting your search criteria or the database is currently empty.
                </div>
                <button className="btn-glass btn-glass-primary" onClick={openCreateModal} style={{ marginTop: '8px' }}>
                  <Plus size={16} />
                  <span>Publish First Post</span>
                </button>
              </div>
            ) : (
              /* Posts Listing */
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {posts.map(post => (
                    <PostCard 
                      key={post.id}
                      post={post}
                      isSelected={selectedPost?.id === post.id}
                      onClick={() => viewPostDetails(post.id)}
                      onEdit={openEditModal}
                      onDelete={triggerDeleteConfirm}
                    />
                  ))}
                </div>

                {/* Pagination Controls Row */}
                <div className="pagination-row">
                  <button 
                    className="btn-glass btn-glass-icon"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    title="Previous Page"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  
                  <span className="page-indicator">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button 
                    className="btn-glass btn-glass-icon"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    title="Next Page"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </>
            )}

            {/* Post Detailed Panel (If selected) */}
            {selectedPost && (
              <div className="glass-panel" style={{ padding: '32px', marginTop: '12px', position: 'relative' }}>
                <button 
                  className="modal-close" 
                  onClick={() => setSelectedPost(null)}
                  style={{ position: 'absolute', top: '16px', right: '16px' }}
                >
                  <X size={20} />
                </button>
                <div className="post-meta" style={{ marginBottom: '16px' }}>
                  <span className="post-meta-item">
                    <User size={14} color="#a855f7" />
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>{selectedPost.author}</span>
                  </span>
                  <span className="post-meta-item">
                    <Calendar size={14} color="#06b6d4" />
                    <span>Created: {new Date(selectedPost.createdAt).toLocaleString()}</span>
                  </span>
                  {selectedPost.updatedAt !== selectedPost.createdAt && (
                    <span className="post-meta-item">
                      <Clock size={14} color="#ec4899" />
                      <span>Updated: {new Date(selectedPost.updatedAt).toLocaleString()}</span>
                    </span>
                  )}
                </div>
                <h3 className="post-title" style={{ fontSize: '28px', marginBottom: '20px' }}>{selectedPost.title}</h3>
                <div style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
                  {selectedPost.content}
                </div>
              </div>
            )}
          </main>

          {/* Right Column - Side Panels */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Filter and Settings Panel */}
            <SearchPanel 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              handleSearchSubmit={handleSearchSubmit}
              handleClearSearch={handleClearSearch}
              limit={limit}
              setLimit={(e) => {
                setLimit(parseInt(e.target.value, 10));
                setCurrentPage(1);
              }}
            />

            {/* Real-time API Logs Terminal */}
            <ConsoleLogs 
              logs={logs}
              clearLogs={() => setLogs([{ id: 1, timestamp: new Date().toLocaleTimeString(), method: 'SYSTEM', url: 'Cleared log stack', status: 'READY', type: 'info' }])}
            />
          </aside>
        </div>
      )}

      {/* Create / Edit Post Modal */}
      <PostFormModal 
        isOpen={isFormOpen}
        formType={formType}
        formData={formData}
        setFormData={setFormData}
        formErrors={formErrors}
        onSubmit={handleFormSubmit}
        onClose={() => setIsFormOpen(false)}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal 
        isOpen={isDeleteConfirmOpen}
        onCancel={() => setIsDeleteConfirmOpen(false)}
        onConfirm={executeDelete}
      />
    </div>
  );
}

import React from 'react';
import { Lock, Layers, ArrowRight } from 'lucide-react';

export default function Login({ 
  loginData, 
  setLoginData, 
  handleLogin, 
  loginError, 
  isLoggingIn, 
  handleAutoFillCredentials 
}) {
  return (
    <div className="login-wrapper">
      <div className="login-card glass-panel">
        <div className="login-header">
          <Lock size={32} color="#a855f7" />
          <h2 className="login-title">Administrator Login</h2>
          <p className="login-subtitle">Authenticate to access the backend API suite</p>
        </div>

        {loginError && (
          <div className="validation-error-box">
            <div className="validation-error-title">
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Lock size={16} />
                <span>Authentication Error</span>
              </span>
            </div>
            <div style={{ marginTop: '4px' }}>{loginError}</div>
          </div>
        )}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="e.g. admin"
              className="input-glass"
              value={loginData.username}
              onChange={(e) => setLoginData(prev => ({ ...prev, username: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••••••"
              className="input-glass"
              value={loginData.password}
              onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
              required
            />
          </div>

          <div className="demo-credentials-box" onClick={handleAutoFillCredentials}>
            <div className="demo-credentials-title">
              <Layers size={14} />
              <span>Demo Credentials (Click to fill)</span>
            </div>
            <div>Username: <span className="demo-credentials-text">admin</span></div>
            <div>Password: <span className="demo-credentials-text">password123</span></div>
          </div>

          <button 
            type="submit" 
            className="btn-glass btn-glass-primary" 
            disabled={isLoggingIn}
            style={{ width: '100%', padding: '14px', fontSize: '15px' }}
          >
            {isLoggingIn ? (
              <div className="spinner"></div>
            ) : (
              <>
                <span>Authenticate Console</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

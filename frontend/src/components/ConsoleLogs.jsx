import React from 'react';
import { Terminal } from 'lucide-react';

export default function ConsoleLogs({ logs, clearLogs }) {
  return (
    <div className="glass-panel logger-panel">
      <div className="logger-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Terminal size={14} />
          <span>Real-time API Logs</span>
        </div>
        <button 
          className="btn-glass" 
          style={{ padding: '2px 8px', fontSize: '9px', borderRadius: '4px' }}
          onClick={clearLogs}
        >
          Clear
        </button>
      </div>

      <div className="logger-console">
        {logs.map(log => (
          <div key={log.id} className={`logger-line ${log.method ? log.method.toLowerCase() : ''}`}>
            {log.method === 'SYSTEM' ? (
              <span style={{ color: '#ec4899' }}>[SYSTEM] {log.url}</span>
            ) : (
              <>
                <span style={{ color: 'var(--text-secondary)' }}>{log.timestamp} </span>
                <span style={{ fontWeight: 600 }}>{log.method} </span>
                <span>{log.url} </span>
                <span style={{ 
                  color: log.type === 'success' ? 'var(--color-success)' : 
                         log.type === 'error' ? 'var(--color-error)' : 
                         log.type === 'pending' ? 'var(--color-warning)' : '#a7f3d0'
                }}>
                  ➔ {log.status}
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

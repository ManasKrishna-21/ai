import React from 'react';

const spinnerStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem',
    gap: '1.5rem',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '4px solid rgba(99, 102, 241, 0.15)',
    borderTopColor: 'var(--accent-primary, #6366f1)',
    borderRadius: '50%',
    animation: 'weguide-spin 0.8s cubic-bezier(0.4, 0, 0.2, 1) infinite',
  },
  text: {
    color: 'var(--text-secondary, #94a3b8)',
    fontSize: '0.95rem',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 500,
    letterSpacing: '0.02em',
  },
};

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <>
      <style>{`
        @keyframes weguide-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div style={spinnerStyles.container}>
        <div style={spinnerStyles.spinner} />
        <span style={spinnerStyles.text}>{message}</span>
      </div>
    </>
  );
}

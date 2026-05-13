"use client";

const shellStyle = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '1rem',
  background: '#f8fafc',
  color: '#0f172a',
  padding: '2rem',
  textAlign: 'center',
};

const spinnerStyle = {
  width: '3rem',
  height: '3rem',
  borderRadius: '9999px',
  border: '4px solid rgba(15, 23, 42, 0.2)',
  borderTopColor: '#0f172a',
  animation: 'spin 0.8s linear infinite',
};

export default function Loading() {
  return (
    <div style={shellStyle}>
      <div style={spinnerStyle} aria-label="Loading"></div>
      <p style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Loading...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

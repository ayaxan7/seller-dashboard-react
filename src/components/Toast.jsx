import React, { useEffect } from 'react';

function Toast({ message, type, onClose }) {
  useEffect(() => {
    if (message) {
      const timeout = type === 'error' ? 6000 : 3500;
      const timer = setTimeout(() => {
        onClose();
      }, timeout);

      return () => clearTimeout(timer);
    }
  }, [message, type, onClose]);

  if (!message) return null;

  const backgroundColor = type === 'error' ? '#e53935' : '#333';

  return (
    <div
      id="toast"
      aria-live="assertive"
      style={{
        position: 'fixed',
        bottom: '18px',
        right: '18px',
        minWidth: '220px',
        zIndex: 9999,
        display: 'block',
        padding: '12px',
        borderRadius: '8px',
        background: backgroundColor,
        color: '#fff'
      }}
    >
      {message}
    </div>
  );
}

export default Toast;

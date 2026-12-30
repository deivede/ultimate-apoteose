import React from 'react';

const TOAST_ICONS = { success: '✅', error: '🚫', info: 'ℹ️' };

export default function ToastNotification({ toast, onClose }) {
  if (!toast) return null;
  return (
    <div className={`toast-notification toast-${toast.type}`}>
      <span className="toast-icon">{TOAST_ICONS[toast.type] || ''}</span>
      <span className="toast-text">{toast.message}</span>
      <button type="button" className="toast-close" onClick={onClose}>
        ✕
      </button>
    </div>
  );
}

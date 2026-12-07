import React, { useEffect, useState } from 'react';
import { Icon } from '@bosch-adux/adux-library-npm';

export default function ToastNotification({ message, type, onClose, duration = 4000 }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  const config = {
    success: { icon: 'boschicon-bosch-ic-checkmark', bg: '#f0fdf4', border: '#2E8B57', text: '#2E8B57' },
    error: { icon: 'boschicon-bosch-ic-close', bg: '#fef2f2', border: '#CC2936', text: '#CC2936' },
    warning: { icon: 'ui-ic-alert-info', bg: '#fffbeb', border: '#F2C037', text: '#92400e' },
  };

  const c = config[type] || config.success;

  return (
    <div style={{
      position: 'fixed', top: 80, right: 24, zIndex: 1100,
      background: c.bg, border: `1px solid ${c.border}`, borderRadius: '4px',
      padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 12,
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      animation: 'slideDown 0.3s ease',
      maxWidth: 400,
    }}>
      <Icon iconName={c.icon} isUiIcon style={{ color: c.text, flexShrink: 0 }} />
      <span style={{ fontSize: 14, color: c.text, flex: 1 }}>{message}</span>
      <button
        onClick={() => { setVisible(false); setTimeout(onClose, 300); }}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: c.text, padding: 4 }}
        aria-label="Close notification"
      >
        <Icon iconName="ui-ic-close" isUiIcon style={{ fontSize: 16 }} />
      </button>
    </div>
  );
}

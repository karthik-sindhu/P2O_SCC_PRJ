import React, { useState } from 'react';
import { Button, Badge } from '@bosch-adux/adux-library-npm';

export default function DecisionDialog({ type, isOpen, onClose, onSubmit }) {
  const [justification, setJustification] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState('');

  if (!isOpen) return null;

  const config = {
    approve: {
      title: 'Approve sourcing request',
      description: 'Confirm that you want to approve this sourcing request.',
      confirmLabel: 'Approve',
      confirmMode: 'primary',
      confirmGroupType: 'primary',
    },
    reject: {
      title: 'Reject sourcing request',
      description: 'The requester will receive the justification and SCC report.',
      confirmLabel: 'Reject',
      confirmMode: 'secondary',
      confirmGroupType: 'destructive',
    },
    return: {
      title: 'Return for revision',
      description: 'The request returns to the requester with instructions.',
      confirmLabel: 'Return for revision',
      confirmMode: 'primary',
      confirmGroupType: 'primary',
      aiSuggested: 'Please apply framework agreement FA-2024-118 conditions, obtain the countersigned single-source approval (CDG 402), and confirm whether the corrosion coating is functionally required.',
    },
  };

  const c = config[type];
  const isValid = justification.length >= 10;

  const containerStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.4)', display: 'flex',
    alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  };

  const dialogStyle = {
    background: 'var(--scc-surface)',
    borderRadius: 'var(--scc-radius)',
    border: '1px solid var(--scc-border)',
    maxWidth: 560,
    width: '90%',
    maxHeight: '80vh',
    overflow: 'auto',
    padding: 24,
  };

  const labelStyle = {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--scc-muted)',
    marginBottom: 4,
    display: 'block',
  };

  const disabledStyle = {
    opacity: 0.5,
    cursor: 'not-allowed',
  };

  return (
    <div style={containerStyle} onClick={onClose}>
      <div
        style={dialogStyle}
        onClick={e => e.stopPropagation()}
      >
        <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 4px 0', color: 'var(--scc-foreground)' }}>
          {c.title}
        </h2>
        <p style={{ fontSize: 13, color: 'var(--scc-muted)', margin: '0 0 20px 0' }}>
          {c.description}
        </p>

        {c.aiSuggested && (
          <div style={{ marginBottom: 16 }}>
            <button
              onClick={() => setAiSuggestion(c.aiSuggested)}
              style={{
                fontSize: 12, color: 'var(--scc-blue)', cursor: 'pointer',
                background: 'none', border: 'none', padding: 0, marginBottom: 8,
              }}
            >
              ✎ Insert AI-suggested wording
            </button>
            {aiSuggestion && (
              <div style={{
                fontSize: 13, color: 'var(--scc-muted)', fontStyle: 'italic',
                padding: 12, background: '#F9FAFB',
                borderRadius: 'var(--scc-radius)', border: '1px solid var(--scc-border)',
              }}>
                {aiSuggestion}
              </div>
            )}
          </div>
        )}

        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>
            Justification <span style={{ color: 'var(--scc-red)' }}>*</span>
          </label>
          <textarea
            value={justification}
            onChange={e => setJustification(e.target.value)}
            placeholder="Enter your justification..."
            rows={4}
            style={{
              width: '100%', padding: 10, fontSize: 14,
              border: `1px solid ${justification.length >= 10 ? 'var(--scc-border)' : justification.length > 0 ? 'var(--scc-red)' : 'var(--scc-border)'}`,
              borderRadius: 'var(--scc-radius)', fontFamily: 'inherit',
              resize: 'vertical', boxSizing: 'border-box',
            }}
          />
          {justification.length > 0 && justification.length < 10 && (
            <p style={{ fontSize: 12, color: 'var(--scc-red)', margin: '4px 0 0 0' }}>
              Minimum 10 characters required
            </p>
          )}
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <Button mode="tertiary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            mode={c.confirmMode}
            group={c.confirmGroupType}
            onClick={() => { onSubmit(justification); onClose(); }}
            disabled={!isValid}
            style={!isValid ? disabledStyle : {}}
          >
            {c.confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

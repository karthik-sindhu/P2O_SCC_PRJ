import React from 'react';
import { Icon } from '@bosch-adux/adux-library-npm';

const timelineEvents = [
  { time: '04 Nov 2026 · 09:12', description: 'Sourcing request submitted in Wescale.', icon: 'ui-ic-document' },
  { time: '04 Nov 2026 · 09:14', description: 'AI analysis started and SCC scorecard generated.', icon: 'ui-ic-sparkle' },
  { time: '04 Nov 2026 · 09:16', description: 'Controller Simon Brandt notified for review.', icon: 'ui-ic-bell' },
];

export default function ConversationLogTab({ events }) {
  const displayedEvents = events || timelineEvents;

  if (!displayedEvents || displayedEvents.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '40px 20px',
        color: 'var(--scc-muted)',
        fontSize: 14,
      }}>
        No events recorded yet.
      </div>
    );
  }

  return (
    <div style={{
      position: 'relative',
      paddingLeft: 24,
    }}>
      <div style={{
        position: 'absolute',
        left: 5,
        top: 6,
        bottom: 6,
        width: 1,
        background: 'var(--scc-border)',
      }} />

      {displayedEvents.map((event, index) => (
        <div
          key={index}
          style={{
            position: 'relative',
            padding: '0 0 20px 24px',
          }}
        >
          <div style={{
            position: 'absolute',
            left: -24,
            top: 3,
            width: 11,
            height: 11,
            borderRadius: '50%',
            background: 'var(--scc-blue)',
            border: '2px solid var(--scc-surface)',
            boxShadow: '0 0 0 1px var(--scc-blue)',
          }} />

          <p style={{
            fontSize: 11,
            color: 'var(--scc-muted)',
            margin: '0 0 2px 0',
          }}>
            {event.time}
          </p>
          <p style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--scc-foreground)',
            margin: 0,
          }}>
            {event.description}
          </p>
        </div>
      ))}
    </div>
  );
}

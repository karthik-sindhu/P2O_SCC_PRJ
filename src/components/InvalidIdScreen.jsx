import { Icon } from '@bosch-adux/adux-library-npm';

export default function InvalidIdScreen({ srId }) {
  const isNoIdProvided = !srId;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: 24,
      backgroundColor: 'var(--scc-bg)',
    }}>
      <div style={{
        background: 'var(--scc-surface)',
        border: '1px solid var(--scc-border)',
        borderRadius: 'var(--scc-radius)',
        padding: '40px',
        maxWidth: 480,
        width: '100%',
        textAlign: 'center',
      }}>
        <div style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: isNoIdProvided ? '#eff6ff' : '#fef2f2',
          border: `2px solid ${isNoIdProvided ? '#003667' : '#CC2936'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
        }}>
          <Icon iconName={isNoIdProvided ? 'boschicon-bosch-ic-alert-info' : 'boschicon-bosch-ic-close'} isUiIcon style={{ fontSize: 28, color: isNoIdProvided ? '#003667' : '#CC2936' }} />
        </div>

        <h2 style={{
          fontSize: 20,
          fontWeight: 700,
          color: isNoIdProvided ? '#003667' : '#CC2936',
          margin: '0 0 12px 0',
        }}>
          {isNoIdProvided ? 'Request ID is Required' : 'Source ID is Invalid'}
        </h2>

        <p style={{
          fontSize: 14,
          color: 'var(--scc-muted)',
          margin: '0 0 8px 0',
          lineHeight: '1.5',
        }}>
          {isNoIdProvided
            ? 'Please provide a Request ID in the URL parameter (e.g., <strong>?srId=30890001</strong>)'
            : `The Request ID <strong style={{ color: 'var(--scc-foreground)' }}>"${srId}"</strong> was not found. Please check the URL and try again.`
          }
        </p>

        <p style={{
          fontSize: 13,
          color: 'var(--scc-muted)',
          margin: '0 0 0 0',
          lineHeight: '1.5',
        }}>
          {isNoIdProvided
            ? 'Navigate to your sourcing request with a valid ID.'
            : 'Only valid Request IDs registered in the system can be accessed.'
          }
        </p>
      </div>
    </div>
  );
}

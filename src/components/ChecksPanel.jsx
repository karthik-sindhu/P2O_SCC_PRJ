import { Badge } from '@bosch-adux/adux-library-npm';

function StatusIndicator({ status }) {
  const badgeTypeMap = {
    success: 'success',
    warning: 'warning',
    error: 'error',
  };

  const labelMap = {
    success: 'OK',
    warning: 'Attention',
    error: 'Exception',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, minWidth: 120 }}>
      <Badge
        type={badgeTypeMap[status]}
        size="m"
        label={labelMap[status]}
      />
    </div>
  );
}

export default function ChecksPanel({ checks, loading, error }) {
  if (loading) return <div className="scc-panel"><p style={{ color: 'var(--scc-muted)' }}>Loading...</p></div>;
  if (error) return <div className="scc-panel"><p style={{ color: 'var(--scc-red)' }}>Error: {error}</p></div>;
  if (!checks || checks.length === 0) return null;

  const checksWithLabels = checks.map(check => {
    const labelMap = { success: 'OK', warning: 'Attention', error: 'Exception' };
    return { ...check, statusLabel: labelMap[check.status] };
  });

  return (
    <div>
      <div className="scc-checks-list">
        {checksWithLabels.map((check, index) => (
          <div key={index} className="scc-check-row">
            <StatusIndicator status={check.status} />
            <div className="scc-check-content">
              <p className="scc-check-name">
                {check.name} — <span style={{ fontWeight: 500 }}>{check.statusText}</span>
              </p>
              <p className="scc-check-evidence">{check.evidence}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

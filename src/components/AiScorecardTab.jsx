import { Icon, Badge } from '@bosch-adux/adux-library-npm';

function ScoreBar({ score, status }) {
  const colorMap = {
    success: 'var(--scc-green)',
    warning: 'var(--scc-yellow)',
    error: 'var(--scc-red)',
  };
  return (
    <div style={{
      height: 8,
      background: 'var(--scc-border)',
      borderRadius: 4,
      overflow: 'hidden',
      marginTop: 8,
    }}>
      <div style={{
        height: '100%',
        width: `${score}%`,
        background: colorMap[status],
        borderRadius: 4,
        transition: 'width 0.3s ease',
      }} />
    </div>
  );
}

export default function AiScorecardTab({ dimensions, loading, error }) {
  if (loading) return <p style={{ color: 'var(--scc-muted)', padding: 20 }}>Loading scorecard...</p>;
  if (error) return <p style={{ color: 'var(--scc-red)', padding: 20 }}>Error: {error}</p>;
  if (!dimensions || dimensions.length === 0) return <p style={{ color: 'var(--scc-muted)', padding: 20 }}>No scorecard data available.</p>;

  return (
    <div>
      {dimensions.map((dim, index) => (
        <div key={index} style={{
          padding: '16px 0',
          borderBottom: index < dimensions.length - 1 ? '1px solid var(--scc-border)' : 'none',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--scc-foreground)' }}>{dim.label}</span>
            <Badge type={dim.status === 'success' ? 'success' : dim.status === 'warning' ? 'warning' : 'error'} size="s" label={dim.statusLabel} />
          </div>
          <p style={{ fontSize: 13, color: 'var(--scc-muted)', margin: '0 0 8px 0' }}>{dim.assessment}</p>
          <ScoreBar score={dim.score} status={dim.status} />
          <p style={{ fontSize: 12, color: 'var(--scc-muted)', margin: '8px 0 0 0', fontStyle: 'italic' }}>{dim.evidence}</p>
        </div>
      ))}
    </div>
  );
}

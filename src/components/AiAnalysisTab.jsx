import { Badge } from '@bosch-adux/adux-library-npm';

export default function AiAnalysisTab({ modules }) {
  if (!modules || modules.length === 0) return <p style={{ color: 'var(--scc-muted)', padding: 20 }}>No analysis data available.</p>;

  return (
    <div className="scc-analysis-grid">
      {modules.map((module, index) => (
        <div key={index} className="scc-analysis-module">
          <div className="scc-analysis-module-header">
            <p className="scc-analysis-module-title">
              {module.title}
            </p>
            <Badge type={module.badgeType} size="s" label={module.status} />
          </div>
          <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 0 0', lineHeight: '1.5' }}>
            {module.content}
          </p>
        </div>
      ))}
    </div>
  );
}

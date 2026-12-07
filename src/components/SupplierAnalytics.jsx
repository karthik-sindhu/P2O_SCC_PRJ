import { useState } from 'react';
import { Icon, Badge } from '@bosch-adux/adux-library-npm';

function ConfidenceMeter({ value }) {
  const color = value >= 80 ? '#2E8B57' : value >= 60 ? '#F2C037' : '#CC2936';
  return (
    <div className="scc-confidence-meter">
      <div className="scc-confidence-meter-label">
        <span>Confidence</span>
        <span className="scc-confidence-meter-value" style={{ color }}>{value}%</span>
      </div>
      <div className="scc-confidence-meter-bar">
        <div className="scc-confidence-meter-fill" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function VerdictBadge({ verdict }) {
  const isApproved = verdict.toLowerCase().startsWith('approve');
  const isReturn = verdict.toLowerCase().includes('ask for more') || verdict.toLowerCase().includes('return');
  return (
    <Badge
      type={isApproved ? 'success' : isReturn ? 'warning' : 'error'}
      size="m"
      label={verdict}
    />
  );
}

function RecommendationSection({ data }) {
  const { recommendation } = data;
  if (!recommendation) return null;

  return (
    <section className="scc-analytics-section">
      <div className="scc-analytics-section-header">
        <Icon iconName="ui-ic-flag" isUiIcon />
        <h3 className="scc-analytics-section-title">Supplier Recommendation</h3>
      </div>
      <div className="scc-analytics-section-body">
        <div className="scc-analytics-verdict">
          <VerdictBadge verdict={recommendation.verdict} />
          <ConfidenceMeter value={recommendation.confidence} />
        </div>
        <p className="scc-analytics-reasoning">{recommendation.reasoning}</p>
      </div>
    </section>
  );
}

function EvaluationSection({ data }) {
  const { strategyEvaluation } = data;
  if (!strategyEvaluation) return null;

  const { supplierStrategy, contractAnalysis } = strategyEvaluation;

  return (
    <section className="scc-analytics-section">
      <div className="scc-analytics-section-header">
        <Icon iconName="ui-ic-chart-histogram" isUiIcon />
        <h3 className="scc-analytics-section-title">Supplier Evaluation</h3>
      </div>
      <div className="scc-evaluation-grid">
        <div className="scc-evaluation-card">
          <h4 className="scc-evaluation-card-title">Strategy Assessment</h4>
          <div className="scc-evaluation-card-metrics">
            <div className="scc-score-indicator">
              <span className={`scc-score-badge scc-score-${supplierStrategy.score >= 70 ? 'success' : supplierStrategy.score >= 50 ? 'warning' : 'error'}`}>
                {supplierStrategy.scoreLabel}
              </span>
              <span className="scc-score-value">{supplierStrategy.score}/100</span>
            </div>
          </div>
          <p className="scc-evaluation-card-assessment">{supplierStrategy.assessment}</p>
          <p className="scc-evaluation-card-details">{supplierStrategy.details}</p>
        </div>
        <div className="scc-evaluation-card">
          <h4 className="scc-evaluation-card-title">Contract Analysis</h4>
          <div className="scc-evaluation-card-metrics">
            <div className="scc-contract-coverage">
              <div className="scc-coverage-bar">
                <div className="scc-coverage-fill" style={{ width: `${contractAnalysis.coverageScore}%`, backgroundColor: contractAnalysis.coverageScore >= 80 ? '#2E8B57' : contractAnalysis.coverageScore >= 50 ? '#F2C037' : '#CC2936' }} />
              </div>
              <span className="scc-coverage-label">{contractAnalysis.coverageScore}% utilized</span>
            </div>
          </div>
          <p className="scc-evaluation-card-assessment">{contractAnalysis.assessment}</p>
          <p className="scc-evaluation-card-details">{contractAnalysis.details}</p>
        </div>
      </div>
    </section>
  );
}

function CompetitionSection({ data }) {
  const { competitionAssessment, singleSourceViability } = data;
  if (!competitionAssessment || !singleSourceViability) return null;

  const hasCompetition = competitionAssessment.competitionForeseen;
  const isViable = singleSourceViability.viable;

  return (
    <section className="scc-analytics-section">
      <div className="scc-analytics-section-header">
        <Icon iconName="ui-ic-nosafe-lr-forward-small" isUiIcon />
        <h3 className="scc-analytics-section-title">Competition & Single Source</h3>
      </div>
      <div className="scc-competition-grid">
        <div className="scc-competition-card">
          <h4 className="scc-competition-card-title">Competition Foreseen</h4>
          <div className="scc-yes-no-badge">
            <Badge type={hasCompetition ? 'success' : 'error'} size="m" label={hasCompetition ? 'Yes' : 'No'} />
          </div>
          {competitionAssessment.confidence && (
            <div className="scc-competition-confidence">
              Confidence: <span className="scc-competition-confidence-value">{competitionAssessment.confidence}</span>
            </div>
          )}
          <p className="scc-competition-details">{competitionAssessment.details}</p>
          <div className="scc-tags-row">
            <div className="scc-tags-column">
              <span className="scc-tag-label">Barriers</span>
              <div className="scc-barrier-tags">
                {competitionAssessment.barriers?.map((barrier, i) => (
                  <span key={i} className="scc-tag scc-tag-barrier">{barrier}</span>
                ))}
              </div>
            </div>
            <div className="scc-tags-column">
              <span className="scc-tag-label">Enablers</span>
              <div className="scc-enabler-tags">
                {competitionAssessment.enablers?.map((enabler, i) => (
                  <span key={i} className="scc-tag scc-tag-enabler">{enabler}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="scc-competition-card">
          <h4 className="scc-competition-card-title">Single Source Viability</h4>
          <div className="scc-viability-row">
            <div>
              <span className="scc-viability-label">Long-term viability</span>
              <Badge type={isViable ? 'success' : 'warning'} size="s" label={isViable ? 'Viable' : 'Not viable'} />
            </div>
            <div>
              <span className="scc-viability-label">Short-term justified</span>
              <Badge type={singleSourceViability.shortTermJustified ? 'success' : 'warning'} size="s" label={singleSourceViability.shortTermJustified ? 'Yes' : 'No'} />
            </div>
          </div>
          <p className="scc-competition-details">{singleSourceViability.reasoning}</p>
          <div className="scc-single-source-risk">
            <span className="scc-risk-label">Long-term risk:</span>
            <span className={`scc-risk-value ${singleSourceViability.longTermRisk.toLowerCase().includes('very high') ? 'risk-critical' : singleSourceViability.longTermRisk.toLowerCase().includes('high') ? 'risk-high' : singleSourceViability.longTermRisk.toLowerCase().includes('moderate') ? 'risk-medium' : 'risk-low'}`}>
              {singleSourceViability.longTermRisk}
            </span>
          </div>
          <div className="scc-mitigations">
            <h5 className="scc-mitigations-title">Recommended Mitigations</h5>
            <ul className="scc-mitigations-list">
              {singleSourceViability.mitigations?.map((mitigation, i) => (
                <li key={i}>{mitigation}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function SimilarDemandsSection({ data }) {
  const { similarDemands } = data;
  if (!similarDemands || similarDemands.length === 0) return null;

  return (
    <section className="scc-analytics-section">
      <div className="scc-analytics-section-header">
        <Icon iconName="ui-ic-nosafe-lr-forward-small" isUiIcon />
        <h3 className="scc-analytics-section-title">Similar Past Demands</h3>
      </div>
      <div className="scc-demands-table-wrapper">
        <table className="scc-demands-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Date</th>
              <th>Supplier</th>
              <th>Amount</th>
              <th>Material Group</th>
              <th>Description</th>
              <th>Outcome</th>
              <th>Savings</th>
            </tr>
          </thead>
          <tbody>
            {similarDemands.map((demand, index) => (
              <tr key={index}>
                <td className="scc-demands-sr-id">{demand.srId}</td>
                <td>{demand.date}</td>
                <td>{demand.supplier}</td>
                <td className="scc-demands-amount">{demand.amount}</td>
                <td>{demand.materialGroup}</td>
                <td>{demand.description}</td>
                <td>{demand.outcome}</td>
                <td className="scc-demands-savings">{demand.savings}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function SupplierAnalytics({ data, loading, error }) {
  if (loading) {
    return (
      <div className="scc-panel scc-supplier-analytics-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 20, color: 'var(--scc-muted)' }}>
          <Icon iconName="ui-ic-loading" isUiIcon />
          Loading supplier analytics...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="scc-panel scc-supplier-analytics-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 20, color: 'var(--scc-red)' }}>
          <Icon iconName="ui-ic-alert-error" isUiIcon />
          Error: {error}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="scc-panel scc-supplier-analytics-panel">
        <div style={{ padding: 20, color: 'var(--scc-muted)' }}>No supplier analytics data available.</div>
      </div>
    );
  }

  return (
    <div className="scc-panel scc-supplier-analytics-panel">
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
        <h2 className="scc-panel-title" style={{ margin: 0 }}>Request Evaluation</h2>
      </div>
      <RecommendationSection data={data} />
      <EvaluationSection data={data} />
      <CompetitionSection data={data} />
      <SimilarDemandsSection data={data} />
    </div>
  );
}

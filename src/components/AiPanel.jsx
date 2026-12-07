import { useState } from 'react';
import { Icon } from '@bosch-adux/adux-library-npm';
import AiAnalysisTab from './AiAnalysisTab';
import AiScorecardTab from './AiScorecardTab';
import ChecksPanel from './ChecksPanel';

export default function AiPanel({
  modules,
  dimensions,
  aiSummary,
  questions,
  checks,
  checksLoading,
  checksError,
  loading,
  scorecardLoading,
  error,
  scorecardError,
  onSend,
  srId,
  technicalContactEmail,
  technicalContactName,
  conversationEvents,
}) {
  const [summaryExpanded, setSummaryExpanded] = useState(false);

  return (
    <div className="scc-panel scc-ai-panel">
      <div className="scc-ai-panel-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 className="scc-panel-title" style={{ margin: 0 }}>AI Summary</h2>
        </div>
      </div>

      {aiSummary && (
        <div className="scc-ai-summary-banner">
          <div className={`scc-ai-summary-text ${summaryExpanded ? 'expanded' : ''}`} dangerouslySetInnerHTML={{ __html: aiSummary }} />
          {aiSummary.length > 200 && (
            <button
              className="scc-summary-toggle"
              onClick={() => setSummaryExpanded(!summaryExpanded)}
            >
              <span className="scc-summary-toggle-text">
                {summaryExpanded ? 'Read less' : 'Read more'}
              </span>
              <Icon
                iconName={summaryExpanded ? 'ui-ic-chevron-up' : 'ui-ic-chevron-down'}
                isUiIcon
              />
            </button>
          )}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <h3 className="scc-panel-title" style={{ fontSize: 14, marginBottom: 8 }}>AI Analysis</h3>
          <div className="scc-section-box">
            <AiAnalysisTab modules={modules} />
          </div>
        </div>
        <div style={{ gridRow: 'span 2' }}>
          <h3 className="scc-panel-title" style={{ fontSize: 14, marginBottom: 8 }}>AI Scorecard</h3>
          <div className="scc-section-box">
            <AiScorecardTab dimensions={dimensions} loading={scorecardLoading} error={scorecardError} />
          </div>
        </div>
        <div>
          <h3 className="scc-panel-title" style={{ fontSize: 14, marginBottom: 8 }}>Automated Checks</h3>
          <div className="scc-section-box">
            <ChecksPanel checks={checks} loading={checksLoading} error={checksError} />
          </div>
        </div>
      </div>
    </div>
  );
}

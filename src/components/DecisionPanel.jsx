import React from 'react';
import { Icon } from '@bosch-adux/adux-library-npm';
import QuestionnaireForm from './QuestionnaireForm';

export default function DecisionPanel({ srId, requestNumber, srTitle, decision, recommendation, onReturn, onApprove, onReject, questions, technicalContactEmail, technicalContactName, onSend }) {
  if (decision) {
    return (
      <div className="scc-panel" style={{ background: decision.type === 'approved' ? '#f0fdf4' : decision.type === 'rejected' ? '#fef2f2' : '#fffbeb' }}>
        <h2 className="scc-panel-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon iconName={decision.icon || 'boschicon-bosch-ic-checkmark'} isUiIcon />
          Decision Made
        </h2>
        <p style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px 0', color: decision.color }}>
          {decision.label}
        </p>
        <p style={{ fontSize: 13, color: 'var(--scc-muted)', margin: 0 }}>
          Justification: {decision.justification}
        </p>
      </div>
    );
  }

  return (
    <div className="scc-panel" style={{ borderLeft: '3px solid var(--scc-blue)' }}>
      <h2 className="scc-panel-title">Recommended Action</h2>

      <div style={{ marginBottom: 16 }}>
        <p className="scc-key-value-label" style={{ marginBottom: 4 }}>Recommendation</p>
        <p style={{ fontSize: 18, fontWeight: 700, color: recommendation ? '#003667' : '#F2C037', margin: 0 }}>
          {recommendation?.verdict || 'Return for revision'}
        </p>
      </div>

      <div style={{ marginBottom: 16 }}>
        <p className="scc-key-value-label" style={{ marginBottom: 4 }}>Confidence</p>
        <p style={{ fontSize: 24, fontWeight: 700, color: '#003667', margin: 0 }}>
          {recommendation?.confidence || 82}%
        </p>
      </div>

      <div style={{ marginBottom: 16 }}>
        <p className="scc-key-value-label" style={{ marginBottom: 4 }}>Reason for recommendation</p>
        <p style={{ fontSize: 13, color: 'var(--scc-muted)', margin: 0, lineHeight: '1.5' }}>
          {recommendation?.reasoning || 'No reasoning available.'}
        </p>
      </div>

      <div style={{ marginTop: 24 }}>
        <h3 className="scc-panel-title" style={{ fontSize: 14, marginBottom: 8 }}>Questionnaire</h3>
          <div className="scc-section-box">
            <QuestionnaireForm
              questions={questions}
              srId={srId}
              requestNumber={requestNumber}
              srTitle={srTitle}
              onSend={onSend}
              technicalContactEmail={technicalContactEmail}
              technicalContactName={technicalContactName}
            />
          </div>
      </div>
    </div>
  );
}

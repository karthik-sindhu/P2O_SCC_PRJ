import React, { useState } from 'react';
import { Icon } from '@bosch-adux/adux-library-npm';

export default function RequestPanel({ requestData, summary, attachments, loading, error }) {
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [expandedFields, setExpandedFields] = useState({});

  function toggleExpand(fieldLabel) {
    setExpandedFields(prev => ({ ...prev, [fieldLabel]: !prev[fieldLabel] }));
  }

  if (loading) return <div className="scc-panel"><p style={{ color: 'var(--scc-muted)', fontSize: 13 }}>Loading...</p></div>;
  if (error) return <div className="scc-panel"><p style={{ color: 'var(--scc-red)', fontSize: 13 }}>Error: {error}</p></div>;
  if (!requestData) return null;

  const itemCount = requestData.itemCount;

  const generalInfo = [
    { label: 'TOTAL ESTIMATED PRICE', value: requestData.amount },
    { label: 'Business unit', value: requestData.businessUnit },
    { label: 'Department', value: requestData.department },
    { label: 'Material group', value: requestData.materialGroup },
    { label: 'Proposed supplier', value: requestData.proposedSupplier },
    { label: 'Number of Items', value: itemCount },
    { label: 'Technical Contact', value: requestData.technicalContact },
  ];

  const sourcingPreferences = [
    { label: 'Preference of request', value: requestData.preferenceOfRequest },
    { label: 'Procurement type', value: requestData.procurementType },
    { label: 'Order type', value: requestData.orderType },
    { label: 'Recurring demand', value: requestData.recurringDemand },
    { label: 'Quotation deadline', value: requestData.quotationDeadline },
  ];

  const qualityContract = [
    { label: 'Preferred delivery date', value: requestData.preferredDeliveryDate },
    { label: 'Existing contract', value: requestData.existingContract },
    { label: 'NDA necessity', value: requestData.ndaNecessity },
    { label: 'Q-relevance', value: requestData.qRelevance },
    { label: 'Quality risk level', value: requestData.qualityRiskLevel },
    { label: 'Outsourcing', value: requestData.outsourcing },
    { label: 'Long Description', value: requestData.longDescription },
    { label: 'Internal note', value: requestData.internalNote },
  ];

  const details = [
    ...generalInfo,
    ...sourcingPreferences,
    ...qualityContract,
  ];

  const hasAttachments = attachments && attachments.length > 0;

  function renderSection(title, items, isCompact = false) {
    const longTextFields = ['Long Description', 'Internal note'];

    return (
      <>
        {title && <h3 className="scc-panel-title" style={{ fontSize: 14, marginTop: 16, marginBottom: 8 }}>{title}</h3>}
        <div className={isCompact ? 'scc-grid-key-value-compact' : 'scc-grid-key-value'}>
          {items.map((item, index) => {
            const isLongText = longTextFields.includes(item.label);
            const valStr = String(item.value ?? '');
            const showExpand = isLongText && valStr.length > 200;
            const expanded = showExpand ? expandedFields[item.label] : true;

            return (
              <div key={index} style={isLongText ? { gridColumn: '1 / -1' } : {}}>
                <p className="scc-key-value-label">{item.label}</p>
                {showExpand ? (
                  <div>
                    <p className="scc-key-value-value" style={{ margin: 0,
                      whiteSpace: !expanded ? 'nowrap' : 'pre-wrap',
                      overflow: !expanded ? 'hidden' : 'visible',
                      textOverflow: !expanded ? 'ellipsis' : 'clip',
                      maxHeight: !expanded ? '1.5em' : 'none'
                    }}>
                      {valStr || '—'}
                    </p>
                    <button className="scc-summary-toggle" onClick={() => toggleExpand(item.label)} style={{ marginTop: 4, fontSize: 13 }}>
                      <span className="scc-summary-toggle-text">{expanded ? 'Read less' : 'Read more'}</span>
                      <Icon iconName={expanded ? 'ui-ic-chevron-up' : 'ui-ic-chevron-down'} isUiIcon />
                    </button>
                  </div>
                ) : (
                  <p className="scc-key-value-value" style={{ margin: 0 }}>{valStr || '—'}</p>
                )}
              </div>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <div className="scc-panel">
      <h2 className="scc-panel-title">Sourcing Request</h2>

      {renderSection(null, details, true)}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 12, color: 'var(--scc-muted)', marginTop: 16, marginBottom: 8 }}>
        <span><strong>Country:</strong> {requestData.country}</span>
        <span><strong>Company Code:</strong> {requestData.companyCode}</span>
        <span><strong>Plant:</strong> {requestData.plant}</span>
        <span><strong>Purchasing Org:</strong> {requestData.purchasingOrganization}</span>
      </div>

      <div style={{ fontSize: 13, marginTop: 12, marginBottom: 4, fontWeight: 600, color: 'var(--scc-foreground)' }}>
        Attachments ({attachments?.length || 0})
      </div>
      {hasAttachments ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 12px' }}>
          {attachments.map((att) => (
            <p key={att.id} style={{ fontSize: 13, color: 'var(--scc-foreground)', margin: 0 }}>
              • {att.name}
            </p>
          ))}
        </div>
      ) : (
        <p style={{ fontSize: 13, color: 'var(--scc-muted)', margin: 0 }}>
          No attachments
        </p>
      )}
    </div>
  );
}

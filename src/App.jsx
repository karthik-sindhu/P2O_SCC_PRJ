import React, { useState, useCallback, useEffect } from 'react';
import { Icon } from '@bosch-adux/adux-library-npm';
import BoschStripe from './components/BoschStripe';
import AppHeader from './components/AppHeader';
import RequestHeader from './components/RequestHeader';
import RequestPanel from './components/RequestPanel';
import ChecksPanel from './components/ChecksPanel';
import AiPanel from './components/AiPanel';
import DecisionPanel from './components/DecisionPanel';
import SupplierAnalytics from './components/SupplierAnalytics';
import QuestionnaireForm from './components/QuestionnaireForm';
import DecisionDialog from './components/DecisionDialog';
import ConversationLogTab from './components/ConversationLogTab';
import ToastNotification from './components/ToastNotification';
import InvalidIdScreen from './components/InvalidIdScreen';
import { workonEmailService } from './api/services/workonEmailService';
import useSriId from './hooks/useSriId';
import useRequestData from './hooks/useRequestData';
import useChecks from './hooks/useChecks';
import useAiAnalysis from './hooks/useAiAnalysis';
import useScorecard from './hooks/useScorecard';
import useTimeline from './hooks/useTimeline';
import useSuggestedQuestions from './hooks/useSuggestedQuestions';
import useNotifications from './hooks/useNotifications';
import useSourcingSummary from './hooks/useSourcingSummary';
import useSupplierAnalytics from './hooks/useSupplierAnalytics';

const decisionConfig = {
  approve: { label: 'Approved', color: '#2E8B57', message: 'Approved — decision written back to Wescale.' },
  reject: { label: 'Rejected', color: '#CC2936', message: 'Rejected — decision written back to Wescale.' },
  return: { label: 'Returned for revision', color: '#F2C037', message: 'Returned for revision — decision written back to Wescale.' },
};

const defaultQuestions = [
  'Is re-qualification of the axis genuinely required if an equivalent DIN-compliant rail set is used?',
  'Can the delivery date be moved by three weeks to allow a limited competitive tender?',
  'Is the specified corrosion coating a functional requirement for this indoor pilot line?',
  'Are the Bamberg and Homburg demands technically identical and therefore bundleable?',
];

const mockAnswers = [
  'No. A DIN-compliant equivalent rail set only requires a two-week validation run, not a full eight-week re-qualification.',
  'Yes, the pilot-line SOP gate has a three-week buffer we have not communicated yet.',
  'No, the indoor environment does not require the upgraded coating; the standard variant is sufficient.',
  'Yes, both plants use the same axis geometry and can be bundled into a single award.',
];

const aiReassessmentText = 'Re-qualification risk drops from eight to two weeks and the coating is not functionally required. A limited three-bidder tender plus de-specification is now realistic; estimated savings rise to 12–15% (approximately 68 k EUR).';

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatDateTime(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year} · ${hours}:${minutes}`;
}

export default function App() {
  const [decisionDialogType, setDecisionDialogType] = useState(null);
  const [decision, setDecision] = useState(null);
  const [notification, setNotification] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(true);
  const [conversationEvents, setConversationEvents] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  const { srId, isValid, loading: sriLoading } = useSriId();

  const { data: requestData, loading: requestLoading, error: requestError } = useRequestData(isValid ? srId : null);
  const { checks, loading: checksLoading, error: checksError } = useChecks(isValid ? srId : null);
  const { modules, loading: aiLoading, error: aiError } = useAiAnalysis(isValid ? srId : null);
  const { dimensions, loading: scorecardLoading, error: scorecardError } = useScorecard(isValid ? srId : null);
  const { events: timelineEvents, loading: timelineLoading, error: timelineError } = useTimeline(isValid ? srId : null);
  const { questions, loading: questionsLoading, error: questionsError } = useSuggestedQuestions(isValid ? srId : null);
  const { notifications, markAllRead, hasUnread } = useNotifications(isValid ? srId : null);
  const { summary, aiSummary, attachments, loading: summaryLoading, error: summaryError } = useSourcingSummary(isValid ? srId : null);
  const { data: supplierAnalyticsData, loading: supplierLoading, error: supplierError } = useSupplierAnalytics(isValid ? srId : null);

  const initialEvents = [
    { time: formatDateTime(new Date()), description: `Sourcing request ${srId || 'submitted'} in Wescale.`, icon: 'ui-ic-document' },
    { time: formatDateTime(new Date()), description: 'AI analysis started and SCC scorecard generated.', icon: 'ui-ic-sparkle' },
    { time: formatDateTime(new Date()), description: 'Controller notified for review.', icon: 'ui-ic-bell' },
  ];

  useEffect(() => {
    if (!isValid) return;
    setConversationEvents(initialEvents);
  }, [isValid, srId]);

  const requestNumber = requestData?.breadcrumbItem || srId;

  const handleQuestionnaireSend = useCallback(async (selectedQs = [], additionalQ = '') => {
    try {
      const srTitle = requestData?.title || '';
      const referenceText = srTitle ? `${requestNumber} — ${srTitle}` : requestNumber;
      const subject = `SCC: ${referenceText}`;

      const introSections = [
        `Please review and respond to the following technical clarification questions for sourcing request ${escapeHtml(referenceText)}:`,
      ];

      if (selectedQs.length > 0) {
        const numberedQuestions = selectedQs
          .map((q, idx) => `${idx + 1}. ${escapeHtml(q)}`)
          .join('<br/>');
        introSections.push(`<b>Questions for Technical Contact:</b><br/>${numberedQuestions}`);
      }

      const trimmedAdditional = typeof additionalQ === 'string' ? additionalQ.trim() : '';
      if (trimmedAdditional) {
        const formattedAdditional = escapeHtml(trimmedAdditional).replace(/\r?\n/g, '<br/>');
        introSections.push(`<b>Additional Question:</b><br/>${formattedAdditional}`);
      }

      const introText = introSections.join('<br/><br/>');

      await workonEmailService.sendInfoMail({
        requestId: requestNumber,
        emailSubject: subject,
        templateSubject: subject,
        introText,
      });

      setNotification({
        type: 'success',
        message: 'Email notification sent via WorkOn service.',
      });

      setConversationEvents(prev => [
        ...prev,
        {
          time: formatDateTime(new Date()),
          description: 'WorkOn email notification sent with questionnaire form.',
          icon: 'ui-ic-mail',
        },
      ]);
    } catch (err) {
      setNotification({
        type: 'error',
        message: `Failed to send email notification: ${err.message}`,
      });
    }
  }, [requestNumber, requestData?.title]);

  const handleDecisionSubmit = useCallback((justification) => {
    const config = decisionConfig[decisionDialogType];
    setDecision({
      type: decisionDialogType,
      label: config.label,
      color: config.color,
      justification,
    });
    setNotification({
      type: 'success',
      message: config.message,
    });

    const decisionEvent = {
      time: formatDateTime(new Date()),
      description: `Decision written back to Wescale: ${config.label}.`,
      icon: 'ui-ic-check',
    };

    setConversationEvents(prev => [...prev, decisionEvent]);
  }, [decisionDialogType]);

  if (sriLoading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: 'var(--scc-bg)',
      }}>
        <p style={{ color: 'var(--scc-muted)', fontSize: 16 }}>Validating Request ID...</p>
      </div>
    );
  }

  return (
    <>
      {isValid ? (
        <div className="scc-app">
          <BoschStripe />
          <AppHeader notifications={notifications} hasUnread={hasUnread} markAllRead={markAllRead} />
          <RequestHeader
            requestData={requestData}
            loading={requestLoading}
            error={requestError}
          />
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #D1D5DB', background: 'var(--scc-surface)', padding: '0 24px' }}>
            {[
              { label: 'Request Info', icon: 'ui-ic-document' },
              { label: 'AI Summary', icon: 'ui-ic-sparkle' },
              { label: 'Request Evaluation', icon: 'ui-ic-chart-histogram' },
              { label: 'Recommended Action', icon: 'ui-ic-flag' },
              { label: 'Conversation Log', icon: 'ui-ic-comment-text' },
            ].map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                style={{
                  background: activeTab === index ? '#003667' : 'transparent',
                  color: activeTab === index ? '#fff' : '#6B7280',
                  border: '1px solid #D1D5DB',
                  borderBottom: activeTab === index ? '1px solid #003667' : '1px solid #D1D5DB',
                  padding: '10px 20px',
                  fontSize: 14,
                  fontWeight: activeTab === index ? 600 : 400,
                  cursor: 'pointer',
                  borderRadius: '4px 4px 0 0',
                  position: 'relative',
                  top: '1px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon iconName={tab.icon} isUiIcon style={{ width: 16, height: 16 }} />
                {tab.label}
              </button>
            ))}
          </div>
          <div className="scc-body">
            <div className="scc-content">
              <div className="scc-main-column">
                {activeTab === 0 && (
                  <RequestPanel
                    requestData={requestData}
                    summary={summary}
                    attachments={attachments}
                    loading={requestLoading || summaryLoading}
                    error={requestError || summaryError}
                  />
                )}
                {activeTab === 1 && (
                  <AiPanel
                    modules={modules}
                    dimensions={dimensions}
                    aiSummary={aiSummary}
                    checks={checks}
                    checksLoading={checksLoading}
                    checksError={checksError}
                    loading={aiLoading || questionsLoading || timelineLoading}
                    scorecardLoading={scorecardLoading}
                    scorecardError={scorecardError}
                    error={aiError || questionsError || timelineError}
                    onSend={handleQuestionnaireSend}
                    srId={srId}
                  />
                )}
                {activeTab === 2 && (
                  <SupplierAnalytics
                    data={supplierAnalyticsData}
                    loading={supplierLoading}
                    error={supplierError}
                  />
                )}
                {activeTab === 3 && (
                  <DecisionPanel
                    srId={srId}
                    requestNumber={requestNumber}
                    srTitle={requestData?.title || ''}
                    decision={decision}
                    recommendation={supplierAnalyticsData?.recommendation}
                    onReturn={() => setDecisionDialogType('return')}
                    onApprove={() => setDecisionDialogType('approve')}
                    onReject={() => setDecisionDialogType('reject')}
                    questions={questions}
                    technicalContactEmail={requestData?.technicalContactEmail || ''}
                    technicalContactName={requestData?.technicalContact || ''}
                    onSend={handleQuestionnaireSend}
                  />
                )}
                {activeTab === 4 && (
                  <ConversationLogTab events={conversationEvents} />
                )}
              </div>
            </div>
          </div>

          <DecisionDialog
            type={decisionDialogType}
            isOpen={!!decisionDialogType}
            onClose={() => setDecisionDialogType(null)}
            onSubmit={handleDecisionSubmit}
          />

          {notification && (
            <ToastNotification
              message={notification.message}
              type={notification.type}
              onClose={() => setNotification(null)}
            />
          )}
        </div>
      ) : (
        <InvalidIdScreen srId={srId} />
      )}
    </>
  );
}

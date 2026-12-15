import React, { useState } from 'react';
import { Button, Icon } from '@bosch-adux/adux-library-npm';

const questionOptions = [
  'Is re-qualification of the axis genuinely required if an equivalent DIN-compliant rail set is used?',
  'Can the delivery date be moved by three weeks to allow a limited competitive tender?',
  'Is the specified corrosion coating a functional requirement for this indoor pilot line?',
  'Are the Bamberg and Homburg demands technically identical and therefore bundleable?',
];

export default function QuestionnaireForm({ questions, srId, requestNumber, srTitle, technicalContactEmail, technicalContactName, onSend }) {
  const [additionalQuestion, setAdditionalQuestion] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState(() =>
    questionOptions.map((_, i) => i)
  );

  const displayedQuestions = questions || questionOptions;
  const referenceId = requestNumber || srId;

  const toggleQuestion = (index) => {
    setSelectedQuestions(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleSend = async () => {
    if (isSending) return;
    setIsSending(true);
    try {
      const selectedQuestionTexts = displayedQuestions.filter((_, i) =>
        selectedQuestions.includes(i)
      );
      await onSend?.(selectedQuestionTexts, additionalQuestion.trim());
      setAdditionalQuestion('');
    } finally {
      setIsSending(false);
    }
  };

  const labelStyle = {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--scc-muted)',
    fontWeight: 700,
    display: 'block',
    marginBottom: 4,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--scc-muted)', fontWeight: 700 }}>Recipient:</span>
        <span style={{ fontSize: 14, color: 'var(--scc-foreground)' }}>
          {technicalContactName || 'N/A'} ·{' '}
          {technicalContactEmail ? (
            <a href={`mailto:${technicalContactEmail}`} style={{ color: 'var(--scc-blue)' }}>
              {technicalContactEmail}
            </a>
          ) : (
            'Email not available'
          )}
        </span>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--scc-muted)', fontWeight: 700 }}>Reference:</span>
        <span style={{ fontSize: 14, color: 'var(--scc-foreground)' }}>{referenceId}{srTitle ? ` — ${srTitle}` : ''}</span>
      </div>

      <div>
        <label style={labelStyle}>Questions for the technical contact</label>
        {displayedQuestions.map((q, i) => (
          <label
            key={i}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 8,
              padding: '10px 0',
              borderBottom: '1px solid var(--scc-border)',
              cursor: 'pointer',
              fontSize: 14,
              color: 'var(--scc-foreground)',
            }}
          >
            <input
              type="checkbox"
              checked={selectedQuestions.includes(i)}
              onChange={() => toggleQuestion(i)}
              style={{
                width: 18,
                height: 18,
                marginTop: 1,
                flexShrink: 0,
                accentColor: 'var(--scc-blue)',
              }}
            />
            {q}
          </label>
        ))}
      </div>

      <div>
        <label htmlFor="additional-question-form" style={labelStyle}>Additional question</label>
        <textarea
          id="additional-question-form"
          value={additionalQuestion}
          onChange={e => setAdditionalQuestion(e.target.value)}
          placeholder="Add an additional question for the technical contact…"
          rows={3}
          style={{
            width: '100%',
            padding: 10,
            fontSize: 14,
            border: '1px solid var(--scc-border)',
            borderRadius: 'var(--scc-radius)',
            fontFamily: 'inherit',
            resize: 'vertical',
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
        <Button mode="primary" onClick={handleSend} disabled={isSending}>
          {isSending ? 'Sending e-mail…' : 'Send e-mail with form'}
        </Button>
      </div>
    </div>
  );
}

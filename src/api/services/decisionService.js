import { USE_MOCK, API_BASE_URL } from '../config';

export const decisionService = {
  async submitDecision(srId, type, justification) {
    if (USE_MOCK) {
      console.log('[MOCK] Decision submitted:', { srId, type, justification });
      await new Promise(resolve => setTimeout(resolve, 500));
      return { success: true, message: `${type} — decision written back to Wescale.` };
    }
    const res = await fetch(`${API_BASE_URL}/requests/${srId}/decision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, justification }),
    });
    if (!res.ok) throw new Error('Failed to submit decision');
    return res.json();
  },

  async submitQuestionnaire(srId, questions, additionalQuestion) {
    if (USE_MOCK) {
      console.log('[MOCK] Questionnaire sent:', { srId, questions, additionalQuestion });
      await new Promise(resolve => setTimeout(resolve, 500));
      return { success: true, message: 'Questionnaire sent successfully. Awaiting technical contact reply.' };
    }
    const res = await fetch(`${API_BASE_URL}/requests/${srId}/questionnaire`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        questions,
        additionalQuestion: additionalQuestion || null,
      }),
    });
    if (!res.ok) throw new Error('Failed to send questionnaire');
    return res.json();
  },
};

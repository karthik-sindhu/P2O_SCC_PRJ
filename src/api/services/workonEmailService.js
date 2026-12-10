import { USE_MOCK, WORKON_EMAIL_API_URL } from '../config.js';

export const DEFAULT_WORKON_EMAIL_PAYLOAD = {
  request: [
    {
      directActions: [],
      usefulLinks: [],
      preName: 'Karthik',
      lastName: 'Duraisamy',
      language: 'en_US',
      senderAddress: 'NoReply.Workon@bosch.com',
      templateSubject: 'SCC Notification Email',
      templateType: 'Notification',
      to: ['duraisamy.karthik@in.bosch.com'],
      cc: ['duraisamy.karthik@in.bosch.com'],
      emailSubject: 'Subject: SCC Notification Email',
      introText: 'Intro Text',
      optionals: [
        {
          key: 'Key ',
          value: 'Value',
        },
        {
          key: 'Key1 ',
          value: 'Value1',
        },
      ],
    },
  ],
};

export const workonEmailService = {
  async sendInfoMail(payload = DEFAULT_WORKON_EMAIL_PAYLOAD) {
    if (USE_MOCK) {
      console.log('[MOCK] Sending WorkOn email notification:', payload);
      return { success: true, mocked: true };
    }

    const res = await fetch(WORKON_EMAIL_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const contentType = res.headers.get('content-type') || '';
    const responseData = contentType.includes('application/json')
      ? await res.json().catch(() => null)
      : await res.text().catch(() => '');

    if (!res.ok) {
      const detail =
        (responseData && typeof responseData === 'object'
          ? responseData.message || responseData.error
          : responseData) || `HTTP ${res.status}`;
      throw new Error(`WorkOn email request failed (${res.status}): ${detail}`);
    }

    return {
      success: true,
      status: res.status,
      data: responseData,
    };
  },
};

import { USE_MOCK, WORKON_EMAIL_API_URL } from '../config.js';

export const DEFAULT_WORKON_EMAIL_PAYLOAD = {
  request: [
    {
      requestId: 'P2O_SCC_REQUEST',
      systemName: 'P2O_SCC',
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

function extractWorkonErrorDetail(responseData) {
  if (Array.isArray(responseData)) {
    const messages = responseData
      .flatMap((item) => (Array.isArray(item?.errors) ? item.errors : []))
      .map((err) => {
        const msg = err?.errorMessage || err?.message || '';
        return err?.fieldName ? `${err.fieldName}: ${msg}` : msg;
      })
      .filter(Boolean);
    if (messages.length > 0) return messages.join('; ');
  }
  if (responseData && typeof responseData === 'object') {
    return responseData.message || responseData.error || '';
  }
  if (typeof responseData === 'string') {
    return responseData.trim();
  }
  return '';
}

function buildPayload(payloadOrOptions) {
  if (payloadOrOptions && Array.isArray(payloadOrOptions.request)) {
    return payloadOrOptions;
  }

  const requestId = payloadOrOptions?.requestId;
  const systemName = payloadOrOptions?.systemName || 'P2O_SCC';
  const emailSubject = payloadOrOptions?.emailSubject;
  const templateSubject = payloadOrOptions?.templateSubject;
  const introText = payloadOrOptions?.introText;

  return {
    request: DEFAULT_WORKON_EMAIL_PAYLOAD.request.map((item) => ({
      ...item,
      systemName,
      ...(requestId ? { requestId: String(requestId) } : {}),
      ...(emailSubject ? { emailSubject } : {}),
      ...(templateSubject ? { templateSubject } : {}),
      ...(introText ? { introText } : {}),
    })),
  };
}

export const workonEmailService = {
  async sendInfoMail(payloadOrOptions) {
    const payload = buildPayload(payloadOrOptions);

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
      const detail = extractWorkonErrorDetail(responseData) || `HTTP ${res.status}`;
      throw new Error(`WorkOn email request failed (${res.status}): ${detail}`);
    }

    return {
      success: true,
      status: res.status,
      data: responseData,
    };
  },
};

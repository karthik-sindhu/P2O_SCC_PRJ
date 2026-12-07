import { USE_MOCK, SOURCING_API_BASE_URL } from '../config.js';

const detailCache = new Map();
const STORAGE_KEY = 'scc_sr_details_cache_v2';

function loadPersistentCache() {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return new Map(Object.entries(parsed));
      }
    }
  } catch (e) {
    console.warn('Could not read persistent cache:', e);
  }
  return new Map();
}

const detailSummaryCache = loadPersistentCache();

function saveToPersistentCache(uuid, summaryObj) {
  try {
    detailSummaryCache.set(uuid, summaryObj);
    if (typeof localStorage !== 'undefined') {
      // Keep up to 250 items to avoid exceeding quota
      const entries = Array.from(detailSummaryCache.entries()).slice(-250);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
    }
  } catch (e) {
    console.warn('Could not save to persistent cache:', e);
  }
}

function formatCurrency(priceObj) {
  if (!priceObj) return '';
  const val = priceObj.value;
  const curr = (priceObj.currency || 'USD').toUpperCase();
  if (val == null) return '';
  const formattedNum = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);
  return `${formattedNum} ${curr}`;
}

export const sourcingService = {
  /**
   * Fetches list of sourcing requests from live API.
   */
  async fetchSourcingRequestsList({ limit = 50, offset = 0 } = {}) {
    if (USE_MOCK) {
      const allData = await import('../mock/allData.js').then(m => m.default || m);
      const results = Object.keys(allData).map(id => ({
        reference: id,
        source: 'mock',
        status: 'TRANSFERRED_TO_BUYER',
        type: 'request',
        attachment_count: allData[id].attachments?.length || 0,
        first_seen_at: new Date().toISOString(),
      }));
      return { total: results.length, results };
    }

    const res = await fetch(`${SOURCING_API_BASE_URL}/sourcing-requests?limit=${limit}&offset=${offset}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch sourcing requests list: HTTP ${res.status}`);
    }
    return res.json();
  },

  /**
   * Fetches full detail for an individual sourcing request UUID with in-memory caching.
   */
  async fetchSourcingRequestDetail(id) {
    if (detailCache.has(id)) {
      return detailCache.get(id);
    }

    if (USE_MOCK) {
      const allData = await import('../mock/allData.js').then(m => m.default || m);
      const srData = allData[id];
      if (!srData) throw new Error(`Source ID ${id} is invalid`);
      return { mockData: srData };
    }

    const res = await fetch(`${SOURCING_API_BASE_URL}/sourcing-requests/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch sourcing request detail for ${id}: HTTP ${res.status}`);
    }
    const data = await res.json();
    detailCache.set(id, data);
    return data;
  },

  /**
   * Returns cached detail if present in memory or persistent storage.
   */
  getCachedDetail(id) {
    if (detailSummaryCache.has(id)) {
      return detailSummaryCache.get(id);
    }
    if (detailCache.has(id)) {
      return detailCache.get(id);
    }
    return null;
  },

  /**
   * Transforms a raw list item and detail payload into a clean UI item.
   */
  transformEnrichedItem(item, detail) {
    // If already transformed object from cache
    if (detail && detail.leadingDisplayNumber && detail.title && detail.buyingChannel !== undefined) {
      return { ...detail, isEnriching: false };
    }

    const rawPayload = detail?.parent?.s3_files?.['object.json']?.raw_payload || {};
    const splitCheck = detail?.parent?.s3_files?.['split_check.json'] || {};

    const leadingDisplayNumber = rawPayload.leading_display_number || rawPayload.number || item.reference.slice(0, 8);
    const title = rawPayload.subject || 'Sourcing Request';
    const supplier = rawPayload.suppliers?.[0]?.name || rawPayload.ad_hoc_suppliers?.[0]?.name || 'N/A';
    const amount = formatCurrency(rawPayload.total_estimated_price) || 'N/A';
    const hasFinding = Boolean(splitCheck.split_detected);
    const buyingChannel = rawPayload.buying_channel || rawPayload.buying_channel_type || '—';

    return {
      uuid: item.reference,
      id: leadingDisplayNumber,
      leadingDisplayNumber,
      title,
      supplier,
      amount,
      buyingChannel,
      findings: hasFinding ? 1 : 0,
      status: hasFinding ? 'error' : 'success',
      source: item.source || 'gp',
      rawStatus: item.status,
      firstSeenAt: item.first_seen_at,
      attachmentCount: item.attachment_count || 0,
      isEnriching: false,
    };
  },

  /**
   * Enriches an individual item with its detail data.
   */
  async enrichItem(item) {
    const uuid = item.reference;
    // Check persistent summary cache first
    if (detailSummaryCache.has(uuid)) {
      return detailSummaryCache.get(uuid);
    }

    try {
      const detail = await this.fetchSourcingRequestDetail(uuid);
      const enriched = this.transformEnrichedItem(item, detail);
      saveToPersistentCache(uuid, enriched);
      return enriched;
    } catch {
      const fallback = {
        uuid,
        id: uuid.slice(0, 8),
        leadingDisplayNumber: uuid.slice(0, 8),
        title: 'Sourcing Request',
        supplier: 'N/A',
        amount: 'N/A',
        buyingChannel: '—',
        findings: 0,
        status: 'success',
        source: item.source || 'gp',
        rawStatus: item.status,
        firstSeenAt: item.first_seen_at,
        attachmentCount: item.attachment_count || 0,
        isEnriching: false,
      };
      saveToPersistentCache(uuid, fallback);
      return fallback;
    }
  },

  /**
   * Fetches the list and enriches records with detail data (Title, Supplier, Amount, Leading Display Number).
   */
  async fetchEnrichedSourcingList({ limit = 50, offset = 0 } = {}) {
    try {
      const listData = await this.fetchSourcingRequestsList({ limit, offset });
      const rawResults = listData.results || [];

      // Fetch details in parallel for list items
      const enrichedResults = await Promise.allSettled(
        rawResults.map(async (item) => {
          const uuid = item.reference;
          try {
            const detail = await this.fetchSourcingRequestDetail(uuid);
            const rawPayload = detail?.parent?.s3_files?.['object.json']?.raw_payload || {};
            const splitCheck = detail?.parent?.s3_files?.['split_check.json'] || {};

            const leadingDisplayNumber = rawPayload.leading_display_number || rawPayload.number || uuid.slice(0, 8);
            const title = rawPayload.subject || 'Sourcing Request';
            const supplier = rawPayload.suppliers?.[0]?.name || rawPayload.ad_hoc_suppliers?.[0]?.name || 'N/A';
            const amount = formatCurrency(rawPayload.total_estimated_price) || 'N/A';
            const hasFinding = Boolean(splitCheck.split_detected);
            const buyingChannel = rawPayload.buying_channel || rawPayload.buying_channel_type || '—';

            return {
              uuid,
              id: leadingDisplayNumber,
              leadingDisplayNumber,
              title,
              supplier,
              amount,
              buyingChannel,
              findings: hasFinding ? 1 : 0,
              status: hasFinding ? 'error' : 'success',
              source: item.source || 'gp',
              rawStatus: item.status,
              firstSeenAt: item.first_seen_at,
              attachmentCount: item.attachment_count || 0,
            };
          } catch {
            return {
              uuid,
              id: uuid.slice(0, 8),
              leadingDisplayNumber: uuid.slice(0, 8),
              title: 'Sourcing Request',
              supplier: 'N/A',
              amount: 'N/A',
              buyingChannel: '—',
              findings: 0,
              status: 'success',
              source: item.source || 'gp',
              rawStatus: item.status,
              firstSeenAt: item.first_seen_at,
              attachmentCount: item.attachment_count || 0,
            };
          }
        })
      );

      const items = enrichedResults.map((r, i) =>
        r.status === 'fulfilled'
          ? r.value
          : {
              uuid: rawResults[i].reference,
              id: rawResults[i].reference.slice(0, 8),
              leadingDisplayNumber: rawResults[i].reference.slice(0, 8),
              title: 'Sourcing Request',
              supplier: 'N/A',
              amount: 'N/A',
              buyingChannel: '—',
              findings: 0,
              status: 'success',
              source: rawResults[i].source || 'gp',
              rawStatus: rawResults[i].status,
              firstSeenAt: rawResults[i].first_seen_at,
              attachmentCount: rawResults[i].attachment_count || 0,
            }
      );

      return {
        total: listData.total || items.length,
        items,
      };
    } catch (err) {
      console.warn('Falling back to mock list data due to:', err);
      const allData = await import('../mock/allData.js').then(m => m.default || m);
      const items = Object.keys(allData).map(id => {
        const sr = allData[id];
        const requestData = sr.request?.requestData || [];
        const checks = sr.checks || [];
        const findings = checks.filter(c => c.status === 'error' || c.status === 'warning').length;
        return {
          uuid: id,
          id,
          leadingDisplayNumber: id,
          title: sr.request?.title || '',
          supplier: requestData.find(r => r.label === 'Proposed supplier')?.value || '',
          amount: requestData.find(r => r.label === 'TOTAL ESTIMATED PRICE')?.value || '',
          buyingChannel: '—',
          findings,
          status: findings > 0 ? 'error' : 'success',
          source: 'mock',
          rawStatus: 'TRANSFERRED_TO_BUYER',
          firstSeenAt: new Date().toISOString(),
          attachmentCount: sr.attachments?.length || 0,
        };
      });
      return { total: items.length, items };
    }
  },

  async fetchRequestSummary(srId) {
    try {
      const detail = await this.fetchSourcingRequestDetail(srId);
      const summaryJson = detail?.parent?.s3_files?.['summary.json'] || {};
      const rawPayload = detail?.parent?.s3_files?.['object.json']?.raw_payload || {};
      const text = summaryJson.sc_attachment_summary_text || rawPayload.description || '';
      const rawAttachments = detail.attachment_ids || rawPayload.attachments || [];
      const attachments = (Array.isArray(rawAttachments) ? rawAttachments : []).map((att, index) => {
        if (typeof att === 'string') return { id: att, name: att };
        return {
          id: att?.id || att?.uuid || `att-${index}`,
          name: att?.name || att?.filename || att?.file_name || `Attachment ${index + 1}`,
        };
      });

      return {
        summary: text,
        aiSummary: text,
        aiSummaryPlain: text,
        attachments,
      };
    } catch {
      const allData = await import('../mock/allData.js').then(m => m.default || m);
      const srData = allData[srId] || allData['SR-101'];
      return {
        summary: srData.summary,
        aiSummary: srData.aiSummary,
        aiSummaryPlain: srData.aiSummaryPlain,
        attachments: srData.attachments || [],
      };
    }
  },

  clearCache() {
    detailCache.clear();
  },
};

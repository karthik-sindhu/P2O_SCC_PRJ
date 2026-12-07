import { USE_MOCK, API_BASE_URL } from '../config.js';
import { sourcingService } from './sourcingService.js';

export function getAttributeValue(attributes = [], keyName) {
  if (!Array.isArray(attributes)) return '';
  const match = attributes.find(
    a => a.key === keyName || a.key?.toLowerCase() === keyName.toLowerCase()
  );
  if (!match || match.value == null) return '';
  const val = match.value;
  if (typeof val === 'string' && val.startsWith('[')) {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed.join(', ') : val;
    } catch {
      return val;
    }
  }
  return String(val);
}

function formatPrice(priceObj) {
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

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toISOString().split('T')[0];
  } catch {
    return dateStr;
  }
}

export function getInternalNote(notes = []) {
  if (!Array.isArray(notes)) return '';
  const internalNotes = notes.filter(
    n => n && typeof n === 'object' && (n.type?.toUpperCase() === 'INTERNAL' || n.note_type?.toUpperCase() === 'INTERNAL')
  );
  if (internalNotes.length > 0) {
    return internalNotes
      .map(n => (typeof n.content === 'string' ? n.content : (n.content != null ? String(n.content) : (n.text || n.value || ''))))
      .filter(Boolean)
      .join('\n\n');
  }
  const stringNotes = notes.filter(n => typeof n === 'string');
  if (stringNotes.length > 0) {
    return stringNotes.join('; ');
  }
  return '';
}

function transformSourcingRequestDetail(detail, srId) {
  const rawPayload = detail?.parent?.s3_files?.['object.json']?.raw_payload || {};
  const attributes = rawPayload.attributes || [];
  const org = rawPayload.organizational_data || {};
  const creator = rawPayload.creator || {};
  const suppliers = rawPayload.suppliers || rawPayload.ad_hoc_suppliers || [];
  const supplierName = suppliers[0]?.name || 'N/A';
  const displayNum = rawPayload.leading_display_number || rawPayload.number || srId;
  const items = rawPayload.items?.items || [];
  const itemCount = rawPayload.items?.total || items.length || 0;
  const headerNotes = rawPayload.notes || detail?.parent?.notes || detail?.notes || [];
  const internalNote = getInternalNote(headerNotes) || getAttributeValue(attributes, 'processing_time_buyer_feedback') || '';

  const existingContractVal = getAttributeValue(attributes, 'existing_contract');
  const existingContractNum = getAttributeValue(attributes, 'existing_contract_number');
  const existingContractFormatted = existingContractNum
    ? `${existingContractVal} (${existingContractNum})`
    : existingContractVal;

  return {
    id: srId,
    uuid: srId,
    title: rawPayload.subject || 'Sourcing Request',
    amount: formatPrice(rawPayload.total_estimated_price) || 'N/A',
    businessUnit: getAttributeValue(attributes, 'affected_divisions') || org.plant || '',
    department: creator.department || getAttributeValue(attributes, 'affected_divisions') || '',
    materialGroup: rawPayload.material_group?.buyer || '',
    proposedSupplier: supplierName,
    technicalContact: creator.display_name ? `${creator.display_name}${creator.phone ? ` (${creator.phone})` : ''}` : '',
    technicalContactEmail: creator.primary_email || '',
    preferenceOfRequest: getAttributeValue(attributes, 'sourcing_type') || getAttributeValue(attributes, 'sourcing_focus') || '',
    procurementType: getAttributeValue(attributes, 'procurement_type') || '',
    orderType: getAttributeValue(attributes, 'order_type') || '',
    recurringDemand: getAttributeValue(attributes, 'recurring_demand') || '',
    quotationDeadline: formatDate(rawPayload.dates?.VALIDITY) || getAttributeValue(attributes, 'estimated_awarding_date') || '',
    preferredDeliveryDate: formatDate(rawPayload.delivery?.date) || '',
    existingContract: existingContractFormatted || '',
    ndaNecessity: getAttributeValue(attributes, 'NDA') || '',
    qRelevance: getAttributeValue(attributes, 'quality_relevance') || '',
    qualityRiskLevel: getAttributeValue(attributes, 'quality_risk_level') || '',
    outsourcing: getAttributeValue(attributes, 'outsourcing') || '',
    longDescription: rawPayload.description || '',
    internalNote,
    buyingChannel: rawPayload.buying_channel || rawPayload.buying_channel_type || '',
    country: org.country || '',
    companyCode: org.company_code || '',
    plant: org.plant || '',
    purchasingOrganization: org.purch_org || '',
    justification: rawPayload.description || '',
    breadcrumbModule: 'Sourcing Request',
    breadcrumbItem: displayNum,
    email: creator.primary_email || '',
    itemCount,
  };
}

export const requestService = {
  async fetchRequestData(srId) {
    // 1. Try fetching from live Sourcing Request Detail API
    try {
      const detail = await sourcingService.fetchSourcingRequestDetail(srId);
      if (detail && detail.parent) {
        return transformSourcingRequestDetail(detail, srId);
      }
    } catch (err) {
      console.warn(`Could not load live sourcing detail for ${srId}, trying mock fallback:`, err);
    }

    // 2. Fallback to mock data
    const allData = await import('../mock/allData.js').then(m => m.default || m);
    const srData = allData[srId] || allData['SR-101'];
    if (!srData) throw new Error('Source ID is invalid');
    const data = srData.request;
    return {
      id: srId,
      uuid: srId,
      title: data.title,
      amount: data.requestData.find(r => r.label === 'TOTAL ESTIMATED PRICE')?.value || '',
      businessUnit: data.requestData.find(r => r.label === 'Business unit')?.value || '',
      department: data.requestData.find(r => r.label === 'Department')?.value || '',
      materialGroup: data.requestData.find(r => r.label === 'Material group')?.value || '',
      proposedSupplier: data.requestData.find(r => r.label === 'Proposed supplier')?.value || '',
      technicalContact: data.requestData.find(r => r.label === 'Technical Contact')?.value || '',
      preferenceOfRequest: data.requestData.find(r => r.label === 'Preference of request')?.value || '',
      procurementType: data.requestData.find(r => r.label === 'Procurement type')?.value || '',
      orderType: data.requestData.find(r => r.label === 'Order type')?.value || '',
      recurringDemand: data.requestData.find(r => r.label === 'Recurring demand')?.value || '',
      quotationDeadline: data.requestData.find(r => r.label === 'Quotation deadline')?.value || '',
      longDescription: data.requestData.find(r => r.label === 'Long Description')?.value || '',
      preferredDeliveryDate: data.requestData.find(r => r.label === 'Preferred delivery date')?.value || '',
      existingContract: data.requestData.find(r => r.label === 'Existing contract')?.value || '',
      ndaNecessity: data.requestData.find(r => r.label === 'NDA necessity')?.value || '',
      qRelevance: data.requestData.find(r => r.label === 'Q-relevance')?.value || '',
      qualityRiskLevel: data.requestData.find(r => r.label === 'Quality risk level')?.value || '',
      outsourcing: data.requestData.find(r => r.label === 'Outsourcing')?.value || '',
      internalNote: data.requestData.find(r => r.label === 'Internal note')?.value || '',
      country: data.requestData.find(r => r.label === 'Country')?.value || '',
      companyCode: data.requestData.find(r => r.label === 'Company Code')?.value || '',
      plant: data.requestData.find(r => r.label === 'Plant')?.value || '',
      purchasingOrganization: data.requestData.find(r => r.label === 'Purchasing Organization')?.value || '',
      justification: data.justification,
      breadcrumbModule: data.breadcrumbModule,
      breadcrumbItem: data.breadcrumbItem || srId,
      email: data.email,
      technicalContactEmail: srData.technicalContactEmail || '',
      itemCount: srData.itemCount || 0,
    };
  },

  async fetchChecks(srId) {
    const allData = await import('../mock/allData.js').then(m => m.default || m);
    const srData = allData[srId] || allData['SR-101'];
    return srData.checks.map(item => ({
      name: item.name,
      status: item.status,
      statusText: item.statusText,
      evidence: item.evidence,
    }));
  },

  async fetchAiAnalysis(srId) {
    const allData = await import('../mock/allData.js').then(m => m.default || m);
    const srData = allData[srId] || allData['SR-101'];
    return srData.aiAnalysis.map(item => ({
      title: item.title,
      content: item.content,
      status: item.status,
      badgeType: item.badgeType,
    }));
  },

  async fetchScorecard(srId) {
    const allData = await import('../mock/allData.js').then(m => m.default || m);
    const srData = allData[srId] || allData['SR-101'];
    return srData.scorecard.map(item => ({
      label: item.label,
      assessment: item.assessment,
      score: item.score,
      status: item.status,
      statusLabel: item.statusLabel,
      evidence: item.evidence,
    }));
  },

  async fetchContracts(srId) {
    const allData = await import('../mock/allData.js').then(m => m.default || m);
    const srData = allData[srId] || allData['SR-101'];
    return srData.contracts.map(item => ({
      id: item.id,
      supplier: item.supplier,
      capacity: item.capacity,
      coverage: item.coverage,
    }));
  },

  async fetchTimeline(srId) {
    const allData = await import('../mock/allData.js').then(m => m.default || m);
    const srData = allData[srId] || allData['SR-101'];
    return srData.timeline.map(item => ({
      time: item.time,
      description: item.description,
      icon: item.icon,
    }));
  },

  async fetchSuggestedQuestions(srId) {
    const allData = await import('../mock/allData.js').then(m => m.default || m);
    const srData = allData[srId] || allData['SR-101'];
    return srData.questions.map(item => item.question);
  },

  async fetchSupplierAnalytics(srId) {
    const allData = await import('../mock/allData.js').then(m => m.default || m);
    const srData = allData[srId] || allData['SR-101'];
    return srData.supplierAnalytics;
  },
};

function transformRequestResponse(raw) {
  return {
    id: raw.id,
    title: raw.title,
    amount: raw.requestedAmount,
    businessUnit: raw.businessUnit,
    department: raw.department,
    materialGroup: raw.materialGroup,
    proposedSupplier: raw.proposedSupplier,
    technicalContact: raw.technicalContact,
    preferenceOfRequest: raw.preferenceOfRequest || '',
    procurementType: raw.procurementType || '',
    orderType: raw.orderType || '',
    recurringDemand: raw.recurringDemand || '',
    quotationDeadline: raw.quotationDeadline || '',
    longDescription: raw.longDescription || '',
    preferredDeliveryDate: raw.preferredDeliveryDate || '',
    existingContract: raw.existingContract || '',
    ndaNecessity: raw.ndaNecessity || '',
    qRelevance: raw.qRelevance || '',
    qualityRiskLevel: raw.qualityRiskLevel || '',
    outsourcing: raw.outsourcing || '',
    internalNote: raw.internalNote || '',
    country: raw.country || '',
    companyCode: raw.companyCode || '',
    plant: raw.plant || '',
    purchasingOrganization: raw.purchasingOrganization || '',
    justification: raw.justification,
    breadcrumbModule: raw.breadcrumbModule,
    breadcrumbItem: raw.breadcrumbItem,
    email: raw.email,
    technicalContactEmail: raw.technicalContactEmail || '',
    itemCount: raw.itemCount || 0,
  };
}

export const questionnaireService = {
  async sendQuestionnaire(srId, recipientEmail, selectedQuestions, additionalQuestion, aiSummary) {
    if (USE_MOCK) {
      console.log('[MOCK] Sending questionnaire to', recipientEmail, 'for SR:', srId);
      console.log('[MOCK] Questions:', selectedQuestions, additionalQuestion);
      console.log('[MOCK] AI Summary:', aiSummary);
      return { success: true, messageId: `MSG-${Date.now()}` };
    }
    const res = await fetch(`${API_BASE_URL}/questionnaire/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        srId,
        recipientEmail,
        questions: selectedQuestions,
        additionalQuestion,
        aiSummary,
      }),
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: 'Failed to send questionnaire' }));
      throw new Error(error.message || 'Failed to send questionnaire');
    }
    return res.json();
  },
};

import { sourcingService } from './sourcingService.js';

export const srIdService = {
  async checkSrIdExists(srId) {
    if (!srId) return { exists: false };

    // 1. Check if it's an existing mock ID
    try {
      const allData = await import('../mock/allData.js').then(m => m.default || m);
      if (Object.prototype.hasOwnProperty.call(allData, srId)) {
        return { exists: true };
      }
    } catch {
      // Continue to API check
    }

    // 2. Validate against live sourcing detail endpoint
    try {
      const detail = await sourcingService.fetchSourcingRequestDetail(srId);
      if (detail && detail.parent) {
        return { exists: true };
      }
    } catch (err) {
      console.warn(`UUID validation failed for ${srId}:`, err);
    }

    // 3. UUID regex fallback (if format is valid UUID, allow opening)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (uuidRegex.test(srId)) {
      return { exists: true };
    }

    return { exists: false };
  }
};

import { USE_MOCK, API_BASE_URL } from '../config';

export const notificationService = {
  async fetchNotifications(srId) {
    if (USE_MOCK) {
      const allData = await import(`../mock/allData.js`).then(m => m.default || m);
      const srData = allData[srId];
      if (!srData) return [];
      return srData.notifications.map(item => ({
        id: item.id,
        text: item.text,
        time: item.time,
        read: item.read,
      }));
    }
    const res = await fetch(`${API_BASE_URL}/notifications`);
    if (!res.ok) throw new Error('Failed to fetch notifications');
    return res.json();
  },

  async markAllRead() {
    if (USE_MOCK) {
      console.log('[MOCK] Notifications marked all read');
      return { success: true };
    }
    const res = await fetch(`${API_BASE_URL}/notifications/read-all`, {
      method: 'PATCH',
    });
    if (!res.ok) throw new Error('Failed to mark notifications as read');
    return res.json();
  },
};

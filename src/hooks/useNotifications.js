import { useState, useEffect, useCallback } from 'react';
import { notificationService } from '../api/services/notificationService';

export default function useNotifications(srId) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadNotifications = useCallback(async () => {
    try {
      const result = await notificationService.fetchNotifications(srId);
      setNotifications(result);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [srId]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markAllRead = useCallback(async () => {
    try {
      await notificationService.markAllRead();
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  return { notifications, loading, error, markAllRead, hasUnread: notifications.some(n => !n.read) };
}

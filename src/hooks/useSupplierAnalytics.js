import { useState, useEffect } from 'react';
import { requestService } from '../api/services/requestService';

export default function useSupplierAnalytics(srId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!srId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await requestService.fetchSupplierAnalytics(srId);
        if (!cancelled) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => { cancelled = true; };
  }, [srId]);

  return { data, loading, error };
}

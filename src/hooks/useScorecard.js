import { useState, useEffect } from 'react';
import { requestService } from '../api/services/requestService';

export default function useScorecard(srId) {
  const [dimensions, setDimensions] = useState(null);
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
        const result = await requestService.fetchScorecard(srId);
        if (!cancelled) {
          setDimensions(result);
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

  return { dimensions, loading, error };
}

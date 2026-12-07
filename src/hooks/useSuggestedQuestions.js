import { useState, useEffect } from 'react';
import { requestService } from '../api/services/requestService';

export default function useSuggestedQuestions(srId) {
  const [questions, setQuestions] = useState(null);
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
        const result = await requestService.fetchSuggestedQuestions(srId);
        if (!cancelled) {
          setQuestions(result);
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

  return { questions, loading, error };
}

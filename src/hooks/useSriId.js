import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { srIdService } from '../api/services/srIdService';

export default function useSriId() {
  const params = useParams();
  const [srId, setSrId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // Priority 1: route param (/sr/:srId)
      const routeSrId = params.srId;
      // Priority 2: query string (?srId=...)
      const querySrId = new URLSearchParams(window.location.search).get('srId');
      const urlSrId = routeSrId || querySrId;

      if (!urlSrId) {
        if (!cancelled) {
          setSrId(null);
          setLoading(false);
        }
        return;
      }

      try {
        const result = await srIdService.checkSrIdExists(urlSrId);
        if (!cancelled) {
          setSrId(result.exists ? urlSrId : null);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setSrId(null);
          setLoading(false);
        }
      }
    }

    load();
    return () => { cancelled = true; };
  }, [params.srId]);

  const isValid = useMemo(() => {
    return !!srId;
  }, [srId]);

  return { srId, isValid, loading };
}

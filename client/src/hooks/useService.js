import { useState, useEffect } from 'react';
import { fetchServiceBySlug } from '../services/api';

const useService = (slug) => {
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetchServiceBySlug(slug)
      .then(res => setService(res.data.data))
      .catch(err => setError(err.response?.data?.message || 'Failed to load service'))
      .finally(() => setLoading(false));
  }, [slug]);

  return { service, loading, error };
};

export default useService;

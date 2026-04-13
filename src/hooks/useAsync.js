import { useState, useCallback } from 'react';

/**
 * Generic async loading/error state handler.
 * @example const { loading, error, run } = useAsync();
 *          await run(someApiCall());
 */
const useAsync = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const run = useCallback(async (promise) => {
    setLoading(true);
    setError(null);
    try {
      const data = await promise;
      return data;
    } catch (err) {
      setError(err?.message || 'An unexpected error occurred.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, run };
};

export default useAsync;

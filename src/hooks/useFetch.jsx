import { useEffect, useState } from "react";
export default function useFetch(url) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setError(null);
      return;
    }
    const abortController = new AbortController();
    const signal = abortController.signal;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setData(null);

      const start = Date.now(); // tempo di inizio

      try {
        const response = await fetch(url, { signal });

        if (!response.ok) {
          throw new Error(response.statusText);
        }

        const json = await response.json();
        setData(json);
      } catch (error) {
        if (error.name === 'AbortError') return;
        setError(error.message);
        setData(null);
      } finally {
        const elapsed = Date.now() - start;
        const delay = Math.max(0, 600 - elapsed);

        setTimeout(() => {
          if (!signal.aborted) {
            setLoading(false);
          }
        }, delay);
      }
    };
    fetchData();
    return () => {
      abortController.abort();
    };
  }, [url]);
  return { loading, data, error };
}
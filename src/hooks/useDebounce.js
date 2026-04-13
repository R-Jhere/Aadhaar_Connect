import { useEffect, useRef } from 'react';

/**
 * Debounces a callback by `delay` ms.
 * @param {Function} fn - Function to debounce.
 * @param {number} delay - Delay in milliseconds.
 */
const useDebounce = (fn, delay = 300) => {
  const timerRef = useRef(null);

  const debouncedFn = (...args) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => fn(...args), delay);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return debouncedFn;
};

export default useDebounce;

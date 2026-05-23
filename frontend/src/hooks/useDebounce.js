import { useState, useEffect } from "react";

/**
 * Delays updating the returned value until `delay` ms after the last change.
 * Useful for search inputs and slider-driven API calls.
 */
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}

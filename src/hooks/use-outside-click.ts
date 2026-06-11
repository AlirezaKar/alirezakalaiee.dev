import { RefObject, useEffect } from "react";

interface UseOutsideClickOptions {
  ignoreSelector?: string;
}

export function useOutsideClick<T extends HTMLElement>(
  ref: RefObject<T | null>,
  callback: (event: MouseEvent | TouchEvent) => void,
  options?: UseOutsideClickOptions
) {
  const ignoreSelector = options?.ignoreSelector;

  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }

      if (ignoreSelector) {
        const target = event.target as Element;
        if (target.closest(ignoreSelector)) {
          return;
        }
      }

      callback(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, callback, ignoreSelector]);
}

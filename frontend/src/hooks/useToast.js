import { useState, useCallback, useRef } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const addToast = useCallback((message, type = 'success', duration = 4000) => {
    const id = ++idRef.current;
    setToasts((prev) => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }

    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const success = useCallback(
    (msg, dur) => addToast(msg, 'success', dur),
    [addToast]
  );
  const error = useCallback(
    (msg, dur) => addToast(msg, 'error', dur ?? 6000),
    [addToast]
  );
  const info = useCallback(
    (msg, dur) => addToast(msg, 'info', dur),
    [addToast]
  );

  return { toasts, addToast, removeToast, success, error, info };
}

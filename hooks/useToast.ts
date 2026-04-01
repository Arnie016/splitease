import { useState, useCallback } from 'react';

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
  duration: number;
}

export function useToast() {
  const [toast, setToast] = useState<ToastState>({
    message: '',
    type: 'success',
    visible: false,
    duration: 2000,
  });

  const showToast = useCallback((
    message: string,
    type: 'success' | 'error' | 'info' = 'success',
    duration = 2000
  ) => {
    setToast({ message, type, visible: true, duration });
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  return {
    toast,
    showToast,
    hideToast,
  };
}

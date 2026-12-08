import { useCallback } from 'react';

export function useToast() {
  const notifySuccess = useCallback((message: string, options = {}) => {
    void import('react-toastify/dist/ReactToastify.css');
    void import('react-toastify').then(({ toast }) => {
      toast.success(message, options);
    });
  }, []);

  const notifyInfo = useCallback((message: string, options = {}) => {
    void import('react-toastify/dist/ReactToastify.css');
    void import('react-toastify').then(({ toast }) => {
      toast.info(message, options);
    });
  }, []);

  const notifyError = useCallback((message: string, options = {}) => {
    void import('react-toastify/dist/ReactToastify.css');
    void import('react-toastify').then(({ toast }) => {
      toast.error(message, options);
    });
  }, []);

  return { notifySuccess, notifyInfo, notifyError };
}

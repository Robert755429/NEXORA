import { useContext } from 'react';
import { ToastContext } from '../contexts/ToastContext.jsx';

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast deve essere usato dentro ToastProvider');
  return ctx;
}

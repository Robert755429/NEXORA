import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext.jsx';

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme deve essere usato dentro ThemeProvider');
  return ctx;
}

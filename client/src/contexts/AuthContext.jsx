import { createContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/authApi.js';
import { TOKEN_KEY, USER_KEY } from '../config/constants.js';
import { readStorage, writeStorage, removeStorage } from '../utils/storage.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(USER_KEY, null));
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

  const refreshMe = useCallback(async () => {
    if (!localStorage.getItem(TOKEN_KEY)) {
      setLoading(false);
      return;
    }
    try {
      const data = await authApi.me();
      setUser(data.user);
      writeStorage(USER_KEY, data.user);
    } catch {
      removeStorage(USER_KEY);
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
      setToken('');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  const login = async (credentials) => {
    const data = await authApi.login(credentials);
    localStorage.setItem(TOKEN_KEY, data.token);
    writeStorage(USER_KEY, data.user);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const register = async (formData) => {
    const data = await authApi.register(formData);
    localStorage.setItem(TOKEN_KEY, data.token);
    writeStorage(USER_KEY, data.user);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignora errori in logout
    }
    localStorage.removeItem(TOKEN_KEY);
    removeStorage(USER_KEY);
    setToken('');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

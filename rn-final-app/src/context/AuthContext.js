import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem('authToken');
        if (stored) {
          setToken(stored);
          api.setToken(stored);
          try {
            const me = await api.get('/me');
            setUser(me.data);
          } catch {}
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signIn = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const t = res.data?.token;
    if (!t) throw new Error('No token');
    setToken(t);
    api.setToken(t);
    await AsyncStorage.setItem('authToken', t);
    try {
      const me = await api.get('/me');
      setUser(me.data);
    } catch {}
  };

  const register = async (name, email, password) => {
    await api.post('/auth/register', { name, email, password });
    await signIn(email, password);
  };

  const signOut = async () => {
    setToken(null);
    setUser(null);
    api.setToken(null);
    await AsyncStorage.removeItem('authToken');
  };

  const value = useMemo(() => ({ token, user, isAuthenticated: !!token, loading, signIn, signOut, register }), [token, user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
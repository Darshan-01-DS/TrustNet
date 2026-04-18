import { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('devkraft_token');
    const savedUser = localStorage.getItem('devkraft_user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password, faceHash) => {
    const { data } = await api.post('/auth/login', { email, password, faceHash });
    localStorage.setItem('devkraft_token', data.token);
    localStorage.setItem('devkraft_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const signup = async (email, name, password, role, faceHash, referredBy) => {
    const { data } = await api.post('/auth/signup', { 
      email, name, password, role, faceHash, referredBy 
    });
    localStorage.setItem('devkraft_token', data.token);
    localStorage.setItem('devkraft_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('devkraft_token');
    localStorage.removeItem('devkraft_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}

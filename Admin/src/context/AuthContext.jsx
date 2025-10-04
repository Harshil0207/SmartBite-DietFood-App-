import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { loginRequest, logoutRequest } from "../api/userApi";

export const AuthContext = createContext({
  isAuthenticated: false,
  token: null,
  user: null,
  loading: false,
  login: async () => {},
  // register: async () => {},
  logout: async () => {},
  refreshUser: async () => {},
});

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("authToken"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const isAuthenticated = Boolean(token);

  const persistToken = useCallback((newToken) => {
    setToken(newToken);
    if (newToken) localStorage.setItem("authToken", newToken);
    else localStorage.removeItem("authToken");
  }, []);

  const refreshUser = useCallback(async () => {
    if (!token) {
      setUser(null);
      return null;
    }
    // Since we don't have a meRequest, we'll set a basic user object
    // In a real app, you might want to store user info in the login response
    setUser({ username: 'Admin User' });
    return { username: 'Admin User' };
  }, [token]);

  useEffect(() => {
    // On mount or token change, try to fetch user
    refreshUser();
  }, [refreshUser]);

  const login = useCallback(async ({ username, password }) => {
    setLoading(true);
    try {
      const res = await loginRequest({ username, password });
      const extracted = res?.data?.token || res?.token;
      if (extracted) {
        persistToken(extracted);
        await refreshUser();
        return { success: true };
      }
      return { success: false, message: "Invalid response" };
    } catch (e) {
      return { success: false, message: e?.response?.data?.message || e.message };
    } finally {
      setLoading(false);
    }
  }, [persistToken, refreshUser]);


  const logout = useCallback(async () => {
    try { await logoutRequest(); } catch (_e) {}
    persistToken(null);
    setUser(null);
  }, [persistToken]);

  const value = useMemo(() => ({
    isAuthenticated,
    token,
    user,
    loading,
    login,
    logout,
    refreshUser,
  }), [isAuthenticated, token, user, loading, login, logout, refreshUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};



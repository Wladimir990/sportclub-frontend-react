// src/context/AuthContext.jsx
// Contexto global de autenticación. Guarda el usuario y token actuales,
// expone login/logout/refrescar-perfil y se usa desde ProtectedRoute
// para decidir si una ruta puede renderizarse.
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authService } from '../api/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const raw = localStorage.getItem('usuario');
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Al montar la app, si hay token, se valida contra /api/auth/me
  // para asegurar que la sesión sigue vigente y los datos están frescos.
  useEffect(() => {
    let activo = true;
    async function validarSesion() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const data = await authService.me();
        const u = data.data || data;
        if (activo) {
          setUsuario(u);
          localStorage.setItem('usuario', JSON.stringify(u));
        }
      } catch {
        if (activo) {
          setUsuario(null);
          setToken(null);
          localStorage.removeItem('token');
          localStorage.removeItem('usuario');
        }
      } finally {
        if (activo) setLoading(false);
      }
    }
    validarSesion();
    return () => {
      activo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await authService.login(email, password);
    const payload = data.data || data;
    localStorage.setItem('token', payload.token);
    localStorage.setItem('usuario', JSON.stringify(payload.user));
    setToken(payload.token);
    setUsuario(payload.user);
    return payload.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.clear();
    setToken(null);
    setUsuario(null);
  }, []);

  const refrescarPerfil = useCallback(async () => {
    const data = await authService.me();
    const u = data.data || data;
    setUsuario(u);
    localStorage.setItem('usuario', JSON.stringify(u));
    return u;
  }, []);

  const value = {
    usuario,
    token,
    loading,
    isAuthenticated: !!token && !!usuario,
    login,
    logout,
    refrescarPerfil,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}

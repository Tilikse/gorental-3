import { createContext, useContext, useState } from 'react';
import { storage } from '../utils/storage';
import { initialData } from '../data/initialData';

const AuthContext = createContext(null);
const removedDemoIds = ['u-admin', 'u-owner-demo', 'u-customer-demo'];

function getStoredSession() {
  const session = storage.get('gorental_session', storage.getSession('gorental_session', null));
  const isRemovedDemo = session && (
    removedDemoIds.includes(session.id) ||
    (session.role === 'admin' && session.id !== 'u-admin-local')
  );
  if (isRemovedDemo) {
    storage.remove('gorental_session');
    storage.removeSession('gorental_session');
    return null;
  }
  return session;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(getStoredSession);

  const login = (email, password, remember = false) => {
    const users = storage.get('gorental_users', initialData.users)
      .filter((item) => !removedDemoIds.includes(item.id));
    const normalizedEmail = email.trim().toLowerCase();
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.trim().toLowerCase();
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;
    const ownerEmail = import.meta.env.VITE_OWNER_EMAIL?.trim().toLowerCase();
    const ownerPassword = import.meta.env.VITE_OWNER_PASSWORD;
    const isAdminLogin = Boolean(
      adminEmail && adminPassword &&
      normalizedEmail === adminEmail &&
      password === adminPassword,
    );
    const isOwnerLogin = Boolean(
      ownerEmail && ownerPassword &&
      normalizedEmail === ownerEmail &&
      password === ownerPassword,
    );
    const user = isAdminLogin
      ? { id: 'u-admin-local', name: 'GoRental Admin', email: adminEmail, role: 'admin', active: true }
      : isOwnerLogin
        ? { id: 'u-owner-local', name: 'GoRental Owner', email: ownerEmail, role: 'owner', active: true }
        : users.find((item) =>
        item.role !== 'admin' &&
        item.email.trim().toLowerCase() === normalizedEmail &&
        item.password === password,
      );
    if (!user || user.active === false) return null;
    storage.remove('gorental_session');
    storage.removeSession('gorental_session');
    if (remember) storage.set('gorental_session', user);
    else storage.setSession('gorental_session', user);
    setCurrentUser(user);
    return user;
  };

  const register = (profile) => {
    const users = storage.get('gorental_users', initialData.users);
    const normalizedEmail = profile.email.trim().toLowerCase();
    if (users.some((item) => item.email.toLowerCase() === normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }
    const user = {
      id: `u-${Date.now()}`,
      active: true,
      role: profile.role,
      ...profile,
      email: normalizedEmail,
    };
    storage.set('gorental_users', [...users, user]);
    storage.set('gorental_session', user);
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    storage.remove('gorental_session');
    storage.removeSession('gorental_session');
    setCurrentUser(null);
  };

  const updateCurrentUser = (updates) => {
    if (!currentUser) return;
    const nextUser = { ...currentUser, ...updates };
    const users = storage.get('gorental_users', initialData.users);
    storage.set('gorental_users', users.map((user) => user.id === nextUser.id ? nextUser : user));
    if (sessionStorage.getItem('gorental_session')) storage.setSession('gorental_session', nextUser);
    else storage.set('gorental_session', nextUser);
    setCurrentUser(nextUser);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, updateCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

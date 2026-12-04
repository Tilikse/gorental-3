import { createContext, useContext, useEffect, useState } from 'react';
import { initialData } from '../data/initialData';
import { storage } from '../utils/storage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [equipment, setEquipment] = useState(() => storage.get('gorental_equipment', initialData.equipment));
  const [users, setUsers] = useState(() => storage.get('gorental_users', initialData.users)
    .filter((item) => !['u-admin', 'u-owner-demo', 'u-customer-demo'].includes(item.id)));
  const [requests, setRequests] = useState(() => storage.get('gorental_requests', initialData.requests));
  const [messages, setMessages] = useState(() => storage.get('gorental_messages', initialData.messages));
  const [notifications, setNotifications] = useState(() => storage.get('gorental_notifications', initialData.notifications));
  const [settings, setSettings] = useState(() => storage.get('gorental_settings', initialData.settings));
  const [favorites, setFavorites] = useState(() => storage.get('gorental_favorites', []));

  useEffect(() => storage.set('gorental_equipment', equipment), [equipment]);
  useEffect(() => storage.set('gorental_users', users), [users]);
  useEffect(() => storage.set('gorental_requests', requests), [requests]);
  useEffect(() => storage.set('gorental_messages', messages), [messages]);
  useEffect(() => storage.set('gorental_notifications', notifications), [notifications]);
  useEffect(() => storage.set('gorental_settings', settings), [settings]);
  useEffect(() => storage.set('gorental_favorites', favorites), [favorites]);

  const addNotification = (title, message, type = 'info') => {
    setNotifications((items) => [
      { id: `n-${Date.now()}`, title, message, type, read: false, createdAt: new Date().toISOString() },
      ...items,
    ]);
  };

  const addRequest = (request) => {
    setRequests((items) => [...items, { id: `r-${Date.now()}`, status: 'pending', createdAt: new Date().toISOString(), ...request }]);
  };

  const updateRequest = (id, status) => {
    setRequests((items) => items.map((item) => item.id === id ? { ...item, status } : item));
  };

  const toggleFavorite = (equipmentId) => {
    setFavorites((items) => items.includes(equipmentId)
      ? items.filter((id) => id !== equipmentId)
      : [...items, equipmentId]);
  };

  return (
    <AppContext.Provider value={{
      equipment, setEquipment, users, setUsers, requests, setRequests, messages, setMessages,
      notifications, setNotifications, settings, setSettings, favorites, toggleFavorite,
      addNotification, addRequest, updateRequest,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

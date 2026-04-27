import { create } from 'zustand';
import { FleetAlert, AlertSeverity } from '@/domain/types';
import { MOCK_ALERTS } from '@/mocks/fleet';

interface AlertsState {
  alerts: FleetAlert[];
  filter: AlertSeverity | 'all';
  addAlert: (alert: FleetAlert) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  setFilter: (filter: AlertSeverity | 'all') => void;
}

export const useAlertsStore = create<AlertsState>((set) => ({
  alerts: [...MOCK_ALERTS],
  filter: 'all',

  addAlert: (alert) =>
    set((state) => ({ alerts: [alert, ...state.alerts] })),

  markRead: (id) =>
    set((state) => ({
      alerts: state.alerts.map((a) => (a.id === id ? { ...a, unread: false } : a)),
    })),

  markAllRead: () =>
    set((state) => ({
      alerts: state.alerts.map((a) => ({ ...a, unread: false })),
    })),

  setFilter: (filter) => set({ filter }),
}));

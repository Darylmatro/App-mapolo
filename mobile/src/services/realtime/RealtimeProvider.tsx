import React, { createContext, useContext, useEffect, useRef } from 'react';
import { RealtimeService } from './RealtimeService';
import { MockRealtimeService } from './MockRealtimeService';
import { MqttRealtimeService } from './MqttRealtimeService';
import { useFleetStore } from '@/stores/fleet.store';
import { useAlertsStore } from '@/stores/alerts.store';

const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK_REALTIME !== 'false';

const RealtimeContext = createContext<RealtimeService | null>(null);

export function RealtimeProvider({ children }: { children: React.ReactNode }) {
  const serviceRef = useRef<RealtimeService>(
    USE_MOCK ? new MockRealtimeService() : new MqttRealtimeService()
  );
  const setVehicle = useFleetStore((s) => s.upsertVehicle);
  const initVehicles = useFleetStore((s) => s.initVehicles);
  const addAlert = useAlertsStore((s) => s.addAlert);

  useEffect(() => {
    const svc = serviceRef.current;

    svc.connect().then(() => {
      initVehicles(svc.getInitialVehicles());
    });

    const unsubV = svc.subscribeVehicles(setVehicle);
    const unsubA = svc.subscribeAlerts(addAlert);

    return () => {
      unsubV();
      unsubA();
      svc.disconnect();
    };
  }, []);

  return (
    <RealtimeContext.Provider value={serviceRef.current}>
      {children}
    </RealtimeContext.Provider>
  );
}

export const useRealtimeService = () => useContext(RealtimeContext);

import { Vehicle, FleetAlert, Unsubscribe } from '@/domain/types';

export type ConnectionStatus = 'idle' | 'connecting' | 'connected' | 'error';

export interface RealtimeService {
  connect(): Promise<void>;
  disconnect(): void;
  subscribeVehicles(cb: (vehicle: Vehicle) => void): Unsubscribe;
  subscribeAlerts(cb: (alert: FleetAlert) => void): Unsubscribe;
  getInitialVehicles(): Vehicle[];
  isConnected(): boolean;
  status: ConnectionStatus;
}

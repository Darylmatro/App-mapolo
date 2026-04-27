export type VehicleType = 'car' | 'van' | 'truck' | 'trike';
export type VehicleStatus = 'moving' | 'idle' | 'stopped';

export interface Vehicle {
  id: string;
  plate: string;
  name: string;
  type: VehicleType;
  driver: string;
  status: VehicleStatus;
  speed: number;
  avgSpeed: number;
  fuel: number;
  distanceToday: number;
  distanceWeek: number;
  location: string;
  lastUpdate: string;
  heading: number;
  position: { lat: number; lng: number };
  color: string;
  load?: number;
  capacity?: number;
}

export type AlertSeverity = 'danger' | 'warning' | 'info';
export type AlertType = 'speed' | 'fuel' | 'geofence' | 'maintenance' | 'engine' | 'trip';

export interface FleetAlert {
  id: string;
  severity: AlertSeverity;
  type: AlertType;
  vehiclePlate: string;
  title: string;
  detail: string;
  location: string;
  timestamp: number;
  unread: boolean;
}

export interface Trip {
  id: string;
  vehicleId: string;
  from: string;
  to: string;
  distanceKm: number;
  durationMin: number;
  avgSpeed: number;
  fuelLiters: number;
  startAt: number;
  endAt: number;
}

export type Unsubscribe = () => void;

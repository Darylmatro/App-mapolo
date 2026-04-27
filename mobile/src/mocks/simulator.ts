import { Vehicle, FleetAlert, AlertType, AlertSeverity } from '@/domain/types';
import { MOCK_VEHICLES } from './fleet';

type VehicleListener = (vehicle: Vehicle) => void;
type AlertListener = (alert: FleetAlert) => void;

const ALERT_POOL: Array<{ severity: AlertSeverity; type: AlertType; title: string; detail: string }> = [
  { severity: 'danger',  type: 'speed',       title: 'Vitesse excessive',  detail: 'Dépassement de la limite autorisée' },
  { severity: 'warning', type: 'fuel',        title: 'Carburant bas',       detail: 'Niveau critique, ravitaillement requis' },
  { severity: 'warning', type: 'geofence',    title: 'Sortie de zone',      detail: 'Zone de livraison franchie' },
  { severity: 'info',    type: 'maintenance', title: 'Maintenance proche',  detail: 'Prochaine révision dans 300 km' },
  { severity: 'info',    type: 'trip',        title: 'Trajet terminé',      detail: 'Destination atteinte' },
];

export class Simulator {
  private vehicles: Vehicle[];
  private vehicleListeners: Set<VehicleListener> = new Set();
  private alertListeners: Set<AlertListener> = new Set();
  private tickTimer: ReturnType<typeof setInterval> | null = null;
  private alertTimer: ReturnType<typeof setInterval> | null = null;
  private alertCounter = 100;

  constructor() {
    this.vehicles = MOCK_VEHICLES.map((v) => ({ ...v }));
  }

  start() {
    this.tickTimer = setInterval(() => this.tick(), 3000);
    this.alertTimer = setInterval(() => this.emitRandomAlert(), 30000);
  }

  stop() {
    if (this.tickTimer) clearInterval(this.tickTimer);
    if (this.alertTimer) clearInterval(this.alertTimer);
  }

  getVehicles(): Vehicle[] {
    return this.vehicles;
  }

  onVehicle(cb: VehicleListener): () => void {
    this.vehicleListeners.add(cb);
    return () => this.vehicleListeners.delete(cb);
  }

  onAlert(cb: AlertListener): () => void {
    this.alertListeners.add(cb);
    return () => this.alertListeners.delete(cb);
  }

  private tick() {
    this.vehicles = this.vehicles.map((v) => {
      if (v.status !== 'moving') return v;

      const rad = (v.heading * Math.PI) / 180;
      const dLat = Math.cos(rad) * 0.0005 * (0.8 + Math.random() * 0.4);
      const dLng = Math.sin(rad) * 0.0005 * (0.8 + Math.random() * 0.4);
      const newSpeed = Math.max(10, Math.min(120, v.speed + (Math.random() - 0.5) * 10));
      const updated: Vehicle = {
        ...v,
        position: { lat: v.position.lat + dLat, lng: v.position.lng + dLng },
        speed: Math.round(newSpeed),
        fuel: Math.max(0, v.fuel - 0.05),
        distanceToday: +(v.distanceToday + 0.004).toFixed(2),
        lastUpdate: new Date().toISOString(),
        heading: (v.heading + (Math.random() - 0.5) * 10 + 360) % 360,
      };
      this.vehicleListeners.forEach((cb) => cb(updated));
      return updated;
    });
  }

  private emitRandomAlert() {
    const vehicle = this.vehicles[Math.floor(Math.random() * this.vehicles.length)];
    const template = ALERT_POOL[Math.floor(Math.random() * ALERT_POOL.length)];
    const alert: FleetAlert = {
      id: `sim-${++this.alertCounter}`,
      ...template,
      vehiclePlate: vehicle.plate,
      location: vehicle.location,
      timestamp: Date.now(),
      unread: true,
    };
    this.alertListeners.forEach((cb) => cb(alert));
  }
}

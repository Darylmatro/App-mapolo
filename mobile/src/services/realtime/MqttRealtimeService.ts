import { Vehicle, FleetAlert, Unsubscribe } from '@/domain/types';
import { RealtimeService, ConnectionStatus } from './RealtimeService';

// TODO: install mqtt package and uncomment when broker is ready
// import mqtt from 'mqtt';

const BROKER_URL = process.env.EXPO_PUBLIC_MQTT_BROKER_URL ?? '';
// const CLIENT_ID = `mapolo-${Math.random().toString(36).slice(2, 9)}`;

type VehicleListener = (v: Vehicle) => void;
type AlertListener = (a: FleetAlert) => void;

export class MqttRealtimeService implements RealtimeService {
  status: ConnectionStatus = 'idle';
  // private client: mqtt.MqttClient | null = null;
  private vehicleListeners: Set<VehicleListener> = new Set();
  private alertListeners: Set<AlertListener> = new Set();
  private reconnectDelay = 1000;

  async connect(): Promise<void> {
    if (!BROKER_URL) {
      console.warn('[MQTT] EXPO_PUBLIC_MQTT_BROKER_URL not set');
      return;
    }
    this.status = 'connecting';
    // TODO: implement MQTT connection
    // this.client = mqtt.connect(BROKER_URL, {
    //   clientId: CLIENT_ID,
    //   username: process.env.EXPO_PUBLIC_MQTT_USERNAME,
    //   password: process.env.EXPO_PUBLIC_MQTT_PASSWORD,
    //   reconnectPeriod: 0, // manual backoff
    // });
    // this.client.on('connect', () => { this.status = 'connected'; this.reconnectDelay = 1000; });
    // this.client.on('error', () => this.scheduleReconnect());
    // this.client.on('message', (topic, payload) => this.handleMessage(topic, payload));
    // this.client.subscribe(['fleet/+/telemetry', 'fleet/+/alerts']);
  }

  disconnect(): void {
    // this.client?.end();
    this.status = 'idle';
  }

  subscribeVehicles(cb: VehicleListener): Unsubscribe {
    this.vehicleListeners.add(cb);
    return () => this.vehicleListeners.delete(cb);
  }

  subscribeAlerts(cb: AlertListener): Unsubscribe {
    this.alertListeners.add(cb);
    return () => this.alertListeners.delete(cb);
  }

  getInitialVehicles(): Vehicle[] {
    return [];
  }

  isConnected(): boolean {
    return this.status === 'connected';
  }

  // TODO confirm payload schema with broker team
  // private handleMessage(topic: string, payload: Buffer) {
  //   const data = JSON.parse(payload.toString());
  //   if (topic.endsWith('/telemetry')) {
  //     const vehicle = this.mapTelemetryToVehicle(data);
  //     this.vehicleListeners.forEach((cb) => cb(vehicle));
  //   } else if (topic.endsWith('/alerts')) {
  //     const alert = this.mapPayloadToAlert(data);
  //     this.alertListeners.forEach((cb) => cb(alert));
  //   }
  // }

  // private mapTelemetryToVehicle(raw: unknown): Vehicle {
  //   // TODO confirm payload schema
  //   throw new Error('Not implemented');
  // }

  // private mapPayloadToAlert(raw: unknown): FleetAlert {
  //   // TODO confirm payload schema
  //   throw new Error('Not implemented');
  // }

  // private scheduleReconnect() {
  //   this.status = 'error';
  //   setTimeout(() => this.connect(), this.reconnectDelay);
  //   this.reconnectDelay = Math.min(this.reconnectDelay * 2, 30000);
  // }
}

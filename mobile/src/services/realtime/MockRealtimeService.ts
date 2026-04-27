import { Vehicle, FleetAlert, Unsubscribe } from '@/domain/types';
import { RealtimeService, ConnectionStatus } from './RealtimeService';
import { Simulator } from '@/mocks/simulator';

export class MockRealtimeService implements RealtimeService {
  status: ConnectionStatus = 'idle';
  private simulator = new Simulator();

  async connect(): Promise<void> {
    this.status = 'connecting';
    await new Promise((r) => setTimeout(r, 400));
    this.simulator.start();
    this.status = 'connected';
  }

  disconnect(): void {
    this.simulator.stop();
    this.status = 'idle';
  }

  subscribeVehicles(cb: (vehicle: Vehicle) => void): Unsubscribe {
    return this.simulator.onVehicle(cb);
  }

  subscribeAlerts(cb: (alert: FleetAlert) => void): Unsubscribe {
    return this.simulator.onAlert(cb);
  }

  getInitialVehicles(): Vehicle[] {
    return this.simulator.getVehicles();
  }

  isConnected(): boolean {
    return this.status === 'connected';
  }
}

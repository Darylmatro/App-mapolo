import { Vehicle, FleetAlert, Trip } from '@/domain/types';

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'v1', plate: 'AX-124-PT', name: 'Peugeot Partner', type: 'van',
    driver: 'Kofi Mensah', status: 'moving', speed: 52, avgSpeed: 44,
    fuel: 68, distanceToday: 87, distanceWeek: 412,
    location: 'Av. Kwame Nkrumah, Dakar', lastUpdate: new Date().toISOString(),
    heading: 45, position: { lat: 14.6937, lng: -17.4441 }, color: '#D97757',
  },
  {
    id: 'v2', plate: 'BK-305-SN', name: 'Toyota Hilux', type: 'truck',
    driver: 'Ama Boateng', status: 'idle', speed: 0, avgSpeed: 38,
    fuel: 31, distanceToday: 143, distanceWeek: 620,
    location: 'Route de Rufisque, Dakar', lastUpdate: new Date(Date.now() - 120000).toISOString(),
    heading: 180, position: { lat: 14.7167, lng: -17.4677 }, color: '#7A9BC4',
    load: 3.2, capacity: 5.0,
  },
  {
    id: 'v3', plate: 'CM-078-DK', name: 'Renault Kangoo', type: 'van',
    driver: 'Kwame Asante', status: 'moving', speed: 67, avgSpeed: 55,
    fuel: 82, distanceToday: 61, distanceWeek: 295,
    location: 'Boulevard de la République', lastUpdate: new Date().toISOString(),
    heading: 270, position: { lat: 14.6820, lng: -17.4600 }, color: '#5C8F5C',
  },
  {
    id: 'v4', plate: 'DX-412-PL', name: 'Bajaj Tricycle', type: 'trike',
    driver: 'Yaw Osei', status: 'stopped', speed: 0, avgSpeed: 25,
    fuel: 15, distanceToday: 38, distanceWeek: 180,
    location: 'Marché Sandaga, Dakar', lastUpdate: new Date(Date.now() - 600000).toISOString(),
    heading: 0, position: { lat: 14.6780, lng: -17.4480 }, color: '#D4A34A',
  },
  {
    id: 'v5', plate: 'EZ-901-NK', name: 'Citroën Berlingo', type: 'car',
    driver: 'Akosua Frimpong', status: 'moving', speed: 78, avgSpeed: 62,
    fuel: 54, distanceToday: 112, distanceWeek: 510,
    location: 'Autoroute à péage, Dakar', lastUpdate: new Date().toISOString(),
    heading: 90, position: { lat: 14.7050, lng: -17.4320 }, color: '#A855F7',
  },
];

const now = Date.now();
const h = (hours: number) => now - hours * 3_600_000;

export const MOCK_ALERTS: FleetAlert[] = [
  {
    id: 'a1', severity: 'danger', type: 'speed', vehiclePlate: 'EZ-901-NK',
    title: 'Vitesse excessive', detail: '78 km/h — limite 50 km/h',
    location: 'Autoroute à péage', timestamp: h(0.1), unread: true,
  },
  {
    id: 'a2', severity: 'warning', type: 'fuel', vehiclePlate: 'DX-412-PL',
    title: 'Carburant bas', detail: '15 % restant — ravitaillement recommandé',
    location: 'Marché Sandaga', timestamp: h(0.5), unread: true,
  },
  {
    id: 'a3', severity: 'warning', type: 'fuel', vehiclePlate: 'BK-305-SN',
    title: 'Carburant bas', detail: '31 % restant',
    location: 'Route de Rufisque', timestamp: h(1.2), unread: true,
  },
  {
    id: 'a4', severity: 'info', type: 'geofence', vehiclePlate: 'AX-124-PT',
    title: 'Sortie de zone', detail: 'Zone Plateau franchie',
    location: 'Av. Kwame Nkrumah', timestamp: h(2.5), unread: false,
  },
  {
    id: 'a5', severity: 'info', type: 'maintenance', vehiclePlate: 'CM-078-DK',
    title: 'Maintenance requise', detail: 'Révision à 50 000 km — échéance dans 500 km',
    location: 'Dépôt central', timestamp: h(25), unread: false,
  },
  {
    id: 'a6', severity: 'danger', type: 'engine', vehiclePlate: 'BK-305-SN',
    title: 'Alerte moteur', detail: 'Code erreur P0300 — ratés d\'allumage',
    location: 'Route de Rufisque', timestamp: h(26), unread: false,
  },
  {
    id: 'a7', severity: 'info', type: 'trip', vehiclePlate: 'AX-124-PT',
    title: 'Trajet terminé', detail: 'Dépôt → Plateau — 12,4 km en 28 min',
    location: 'Av. Kwame Nkrumah', timestamp: h(49), unread: false,
  },
];

export const MOCK_TRIPS: Trip[] = [
  {
    id: 't1', vehicleId: 'v1',
    from: 'Dépôt Central', to: 'Zone Plateau',
    distanceKm: 12.4, durationMin: 28, avgSpeed: 26.6, fuelLiters: 1.4,
    startAt: h(2), endAt: h(2) + 28 * 60_000,
  },
  {
    id: 't2', vehicleId: 'v1',
    from: 'Zone Plateau', to: 'Port Autonome',
    distanceKm: 8.7, durationMin: 19, avgSpeed: 27.5, fuelLiters: 1.0,
    startAt: h(4), endAt: h(4) + 19 * 60_000,
  },
  {
    id: 't3', vehicleId: 'v1',
    from: 'Port Autonome', to: 'Dépôt Central',
    distanceKm: 14.2, durationMin: 34, avgSpeed: 25.1, fuelLiters: 1.6,
    startAt: h(26), endAt: h(26) + 34 * 60_000,
  },
  {
    id: 't4', vehicleId: 'v1',
    from: 'Dépôt Central', to: 'Marché Sandaga',
    distanceKm: 5.3, durationMin: 15, avgSpeed: 21.2, fuelLiters: 0.6,
    startAt: h(50), endAt: h(50) + 15 * 60_000,
  },
];

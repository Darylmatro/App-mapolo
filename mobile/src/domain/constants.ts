import { VehicleStatus, AlertSeverity, VehicleType, AlertType } from './types';

export const STATUS_META: Record<VehicleStatus, { label: string; color: string; bg: string }> = {
  moving: { label: 'En mouvement', color: '#5C8F5C', bg: '#F0FDF4' },
  idle:   { label: 'Au ralenti',   color: '#D4A34A', bg: '#FEFCE8' },
  stopped:{ label: 'Arrêté',       color: '#B8543F', bg: '#FFF1F2' },
};

export const TYPE_LABEL: Record<VehicleType, string> = {
  car:   'Voiture',
  van:   'Camionnette',
  truck: 'Camion',
  trike: 'Tricycle',
};

export const ALERT_SEVERITY_META: Record<AlertSeverity, { color: string; bg: string; border: string }> = {
  danger:  { color: '#B8543F', bg: '#FFF1F2', border: '#F87171' },
  warning: { color: '#D4A34A', bg: '#FEFCE8', border: '#FCD34D' },
  info:    { color: '#7A9BC4', bg: '#EFF6FF', border: '#93C5FD' },
};

export const ALERT_TYPE_LABEL: Record<AlertType, string> = {
  speed:       'Vitesse excessive',
  fuel:        'Carburant bas',
  geofence:    'Sortie de zone',
  maintenance: 'Maintenance requise',
  engine:      'Moteur',
  trip:        'Trajet',
};

import { create } from 'zustand';
import { Vehicle, VehicleType } from '@/domain/types';

interface FleetState {
  vehicles: Vehicle[];
  selectedId: string | null;
  filter: VehicleType | 'all';
  initVehicles: (vehicles: Vehicle[]) => void;
  upsertVehicle: (vehicle: Vehicle) => void;
  selectVehicle: (id: string | null) => void;
  setFilter: (filter: VehicleType | 'all') => void;
}

export const useFleetStore = create<FleetState>((set) => ({
  vehicles: [],
  selectedId: null,
  filter: 'all',

  initVehicles: (vehicles) => set({ vehicles }),

  upsertVehicle: (vehicle) =>
    set((state) => {
      const idx = state.vehicles.findIndex((v) => v.id === vehicle.id);
      if (idx === -1) return { vehicles: [...state.vehicles, vehicle] };
      const next = [...state.vehicles];
      next[idx] = vehicle;
      return { vehicles: next };
    }),

  selectVehicle: (selectedId) => set({ selectedId }),
  setFilter: (filter) => set({ filter }),
}));

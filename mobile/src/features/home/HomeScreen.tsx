import React, { useRef, useMemo } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import MapView, { PROVIDER_GOOGLE, PROVIDER_DEFAULT } from 'react-native-maps';
import { router } from 'expo-router';
import { useFleetStore } from '@/stores/fleet.store';
import { useAlertsStore } from '@/stores/alerts.store';
import { useTheme } from '@/shared/theme/ThemeContext';
import { VehicleMarker } from './components/VehicleMarker';
import { FilterChips } from './components/FilterChips';
import { FleetBottomSheet } from './components/FleetBottomSheet';
import { MAP_STYLE_WARM, MAP_STYLE_DARK, MAP_STYLE_MONO } from '@/shared/mapStyles';
import { VehicleType } from '@/domain/types';
import { SimpleBottomSheetRef } from '@/shared/ui/SimpleBottomSheet';

const MAP_STYLES = { warm: MAP_STYLE_WARM, dark: MAP_STYLE_DARK, mono: MAP_STYLE_MONO };
const PROVIDER = Platform.OS === 'android' ? PROVIDER_GOOGLE : PROVIDER_DEFAULT;
const INITIAL_REGION = { latitude: 14.693, longitude: -17.445, latitudeDelta: 0.08, longitudeDelta: 0.08 };

export default function HomeScreen() {
  const { theme, themeName } = useTheme();
  const vehicles = useFleetStore((s) => s.vehicles);
  const selectedId = useFleetStore((s) => s.selectedId);
  const filter = useFleetStore((s) => s.filter);
  const selectVehicle = useFleetStore((s) => s.selectVehicle);
  const setFilter = useFleetStore((s) => s.setFilter);
  const unreadCount = useAlertsStore((s) => s.alerts.filter((a) => a.unread).length);
  const bottomSheetRef = useRef<SimpleBottomSheetRef>(null);

  const filtered = useMemo(
    () => (filter === 'all' ? vehicles : vehicles.filter((v) => v.type === filter)),
    [vehicles, filter]
  );

  const counts = useMemo(() => {
    const c: Partial<Record<VehicleType | 'all', number>> = { all: vehicles.length };
    for (const v of vehicles) c[v.type] = (c[v.type] ?? 0) + 1;
    return c;
  }, [vehicles]);

  const activeCount = vehicles.filter((v) => v.status !== 'stopped').length;

  return (
    <View style={styles.root}>
      <MapView
        style={styles.map}
        provider={PROVIDER}
        initialRegion={INITIAL_REGION}
        customMapStyle={MAP_STYLES[themeName]}
        showsUserLocation
      >
        {filtered.map((v) => (
          <VehicleMarker
            key={v.id}
            vehicle={v}
            selected={v.id === selectedId}
            onPress={() => {
              selectVehicle(v.id);
              bottomSheetRef.current?.snapToIndex(1);
            }}
          />
        ))}
      </MapView>

      <View style={[styles.chipsContainer, { backgroundColor: theme.surface + 'EE' }]}>
        <FilterChips active={filter} counts={counts} onChange={setFilter} />
      </View>

      <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.summaryTitle, { color: theme.textSec }]}>Flotte</Text>
        <Text style={[styles.summaryValue, { color: theme.text, fontVariant: ['tabular-nums'] }]}>
          {activeCount}/{vehicles.length}
        </Text>
        {unreadCount > 0 && (
          <View style={[styles.alertBadge, { backgroundColor: theme.danger }]}>
            <Text style={styles.alertBadgeText}>{unreadCount}</Text>
          </View>
        )}
      </View>

      <View style={[styles.mockBadge, { backgroundColor: '#F59E0B' }]}>
        <Text style={styles.mockText}>MOCK</Text>
      </View>

      <FleetBottomSheet
        vehicles={filtered}
        selectedId={selectedId}
        onSelect={(id) => {
          selectVehicle(id);
          router.push({ pathname: '/(tabs)/details', params: { vehicleId: id } });
        }}
        bottomSheetRef={bottomSheetRef}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  map: { flex: 1 },
  chipsContainer: {
    position: 'absolute', top: 56, left: 0, right: 0,
    paddingVertical: 8,
  },
  summaryCard: {
    position: 'absolute', top: 56, right: 16,
    padding: 10, borderRadius: 14, borderWidth: 1,
    alignItems: 'center', minWidth: 64,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 6, elevation: 4,
  },
  summaryTitle: { fontSize: 10, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  summaryValue: { fontSize: 20, fontWeight: '700', marginTop: 2 },
  alertBadge: { marginTop: 4, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  alertBadgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  mockBadge: {
    position: 'absolute', top: 104, left: 16,
    borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3,
  },
  mockText: { color: '#fff', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
});

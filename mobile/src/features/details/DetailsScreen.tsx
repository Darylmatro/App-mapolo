import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useFleetStore } from '@/stores/fleet.store';
import { useTheme } from '@/shared/theme/ThemeContext';
import { StatusPill } from '@/shared/ui/StatusPill';
import { VehicleIcon } from '@/shared/icons/VehicleIcon';
import { FuelGauge } from './components/FuelGauge';
import { DistanceChart } from './components/DistanceChart';
import { MOCK_TRIPS } from '@/mocks/fleet';
import { RADIUS, SHADOW } from '@/shared/theme/tokens';
import { formatDistance, formatDuration, formatTime } from '@/utils/formatters';

function StatCell({ label, value, sub }: { label: string; value: string; sub?: string }) {
  const { theme } = useTheme();
  return (
    <View style={styles.statCell}>
      <Text style={[styles.statValue, { color: theme.text, fontVariant: ['tabular-nums'] }]}>{value}</Text>
      {sub && <Text style={[styles.statSub, { color: theme.textTer, fontVariant: ['tabular-nums'] }]}>{sub}</Text>}
      <Text style={[styles.statLabel, { color: theme.textSec }]}>{label}</Text>
    </View>
  );
}

export function DetailsScreen() {
  const { vehicleId } = useLocalSearchParams<{ vehicleId?: string }>();
  const { theme } = useTheme();
  const vehicles = useFleetStore((s) => s.vehicles);
  const selectVehicle = useFleetStore((s) => s.selectVehicle);
  const vehicle = vehicles.find((v) => v.id === vehicleId) ?? vehicles[0];
  const trips = MOCK_TRIPS.filter((t) => t.vehicleId === vehicle?.id);

  if (vehicles.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: theme.bg }]}>
        <ActivityIndicator color={theme.accent} />
      </View>
    );
  }

  if (!vehicle) {
    return (
      <View style={[styles.center, { backgroundColor: theme.bg }]}>
        <Text style={{ color: theme.textSec }}>Sélectionne un véhicule sur la carte.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: theme.bg }]}>
      {/* Vehicle selector chips */}
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        style={[styles.selectorBar, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}
        contentContainerStyle={styles.selectorContent}
      >
        {vehicles.map((v) => {
          const active = v.id === vehicle.id;
          return (
            <TouchableOpacity
              key={v.id}
              style={[
                styles.selectorChip,
                {
                  backgroundColor: active ? vehicle.color : theme.surface2,
                  borderColor: active ? vehicle.color : theme.border,
                },
              ]}
              onPress={() => selectVehicle(v.id)}
              accessibilityLabel={`Voir ${v.plate}`}
            >
              <VehicleIcon type={v.type} size={14} color={active ? '#fff' : theme.textSec} />
              <Text style={[styles.selectorText, { color: active ? '#fff' : theme.textSec, fontVariant: ['tabular-nums'] }]}>
                {v.plate}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.headerIcon, { backgroundColor: vehicle.color }]}>
            <VehicleIcon type={vehicle.type} size={22} color="#fff" />
          </View>
          <View style={styles.headerText}>
            <Text style={[styles.vehicleName, { color: theme.text }]}>{vehicle.name}</Text>
            <Text style={[styles.vehiclePlate, { color: theme.textSec, fontVariant: ['tabular-nums'] }]}>
              {vehicle.plate}
            </Text>
          </View>
          <StatusPill status={vehicle.status} />
        </View>

        {/* Hero card: fuel gauge + stats */}
        <View style={[styles.heroCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.heroLeft}>
            <FuelGauge fuel={vehicle.fuel} />
          </View>
          <View style={styles.heroRight}>
            <View style={styles.statGrid}>
              <StatCell label="Vitesse" value={`${vehicle.speed}`} sub="km/h" />
              <StatCell label="Moyenne" value={`${vehicle.avgSpeed}`} sub="km/h" />
              <StatCell label="Aujourd'hui" value={formatDistance(vehicle.distanceToday)} />
              <StatCell label="Cette semaine" value={formatDistance(vehicle.distanceWeek)} />
            </View>
          </View>
        </View>

        {/* Distance chart */}
        <DistanceChart vehicleId={vehicle.id} weekTotal={vehicle.distanceWeek} />

        {/* Load gauge (trucks only) */}
        {vehicle.load != null && vehicle.capacity != null && (
          <View style={[styles.loadCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={styles.loadHeader}>
              <Text style={[styles.loadTitle, { color: theme.text }]}>Chargement</Text>
              <Text style={[styles.loadValue, { color: theme.accent, fontVariant: ['tabular-nums'] }]}>
                {vehicle.load.toFixed(1)} / {vehicle.capacity} t
              </Text>
            </View>
            <View style={[styles.loadTrack, { backgroundColor: theme.surface2 }]}>
              <View
                style={[
                  styles.loadFill,
                  {
                    width: `${(vehicle.load / vehicle.capacity) * 100}%` as `${number}%`,
                    backgroundColor: vehicle.load / vehicle.capacity > 0.9 ? theme.danger : theme.accent,
                  },
                ]}
              />
            </View>
            <View style={styles.loadTicks}>
              {[0, 25, 50, 75, 100].map((t) => (
                <Text key={t} style={[styles.loadTick, { color: theme.textTer }]}>{t}%</Text>
              ))}
            </View>
          </View>
        )}

        {/* Trips */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Trajets récents</Text>
        {trips.length === 0 ? (
          <Text style={[styles.empty, { color: theme.textTer }]}>Aucun trajet enregistré.</Text>
        ) : (
          trips.map((trip) => (
            <View key={trip.id} style={[styles.tripRow, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.tripMain}>
                <Text style={[styles.tripRoute, { color: theme.text }]} numberOfLines={1}>
                  {trip.from} → {trip.to}
                </Text>
                <Text style={[styles.tripDetail, { color: theme.textSec }]}>
                  {formatTime(trip.startAt)} · {formatDuration(trip.durationMin)} · {trip.fuelLiters.toFixed(1)} L
                </Text>
              </View>
              <View style={styles.tripRight}>
                <Text style={[styles.tripDistance, { color: theme.accent, fontVariant: ['tabular-nums'] }]}>
                  {formatDistance(trip.distanceKm)}
                </Text>
                <Text style={[styles.tripSpeed, { color: theme.textTer, fontVariant: ['tabular-nums'] }]}>
                  {trip.avgSpeed.toFixed(0)} km/h
                </Text>
              </View>
            </View>
          ))
        )}
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  selectorBar: { borderBottomWidth: 1, flexGrow: 0 },
  selectorContent: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  selectorChip: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: RADIUS.pill, borderWidth: 1,
  },
  selectorText: { fontSize: 12, fontWeight: '600' },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerIcon: {
    width: 48, height: 48, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
  },
  headerText: { flex: 1 },
  vehicleName: { fontSize: 18, fontWeight: '700' },
  vehiclePlate: { fontSize: 14, marginTop: 2 },
  heroCard: {
    borderRadius: RADIUS.card, borderWidth: 1, padding: 16,
    flexDirection: 'row', gap: 12, ...SHADOW.card,
  },
  heroLeft: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heroRight: { flex: 1 },
  statGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  statCell: { width: '46%', alignItems: 'center', paddingVertical: 6 },
  statValue: { fontSize: 22, fontWeight: '800' },
  statSub: { fontSize: 11, marginTop: -2 },
  statLabel: { fontSize: 11, marginTop: 2 },
  loadCard: { borderRadius: RADIUS.card, borderWidth: 1, padding: 16, ...SHADOW.card },
  loadHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  loadTitle: { fontSize: 15, fontWeight: '700' },
  loadValue: { fontSize: 15, fontWeight: '700' },
  loadTrack: { height: 10, borderRadius: 5, overflow: 'hidden' },
  loadFill: { height: '100%', borderRadius: 5 },
  loadTicks: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  loadTick: { fontSize: 10 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginTop: 4 },
  empty: { fontStyle: 'italic' },
  tripRow: {
    borderRadius: RADIUS.md, borderWidth: 1, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  tripMain: { flex: 1 },
  tripRoute: { fontSize: 14, fontWeight: '600' },
  tripDetail: { fontSize: 12, marginTop: 2 },
  tripRight: { alignItems: 'flex-end' },
  tripDistance: { fontSize: 15, fontWeight: '700' },
  tripSpeed: { fontSize: 11, marginTop: 2 },
});

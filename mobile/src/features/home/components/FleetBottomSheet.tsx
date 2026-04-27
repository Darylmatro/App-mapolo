import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import SimpleBottomSheet, { SimpleBottomSheetRef } from '@/shared/ui/SimpleBottomSheet';
import { Vehicle } from '@/domain/types';
import { useTheme } from '@/shared/theme/ThemeContext';
import { StatusPill } from '@/shared/ui/StatusPill';
import { VehicleIcon } from '@/shared/icons/VehicleIcon';
import { RADIUS } from '@/shared/theme/tokens';
import { formatRelativeTime, formatDistance } from '@/utils/formatters';

const { height: SCREEN_H } = Dimensions.get('window');
const SNAP_HEIGHTS = [Math.round(SCREEN_H * 0.22), Math.round(SCREEN_H * 0.42), Math.round(SCREEN_H * 0.72)];

interface Props {
  vehicles: Vehicle[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  bottomSheetRef: React.RefObject<SimpleBottomSheetRef | null>;
}

function KpiBox({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  const { theme } = useTheme();
  return (
    <View style={[styles.kpi, { backgroundColor: theme.surface2, borderColor: theme.border }]}>
      <Text style={[styles.kpiValue, { color: accent ? theme.accent : theme.text, fontVariant: ['tabular-nums'] }]}>
        {value}
      </Text>
      <Text style={[styles.kpiLabel, { color: theme.textSec }]}>{label}</Text>
    </View>
  );
}

function VehicleRow({ vehicle, selected, onPress }: {
  vehicle: Vehicle; selected: boolean; onPress: () => void;
}) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.row,
        { borderColor: theme.border, borderLeftColor: selected ? vehicle.color : 'transparent' },
      ]}
      onPress={onPress}
      accessibilityLabel={`Sélectionner ${vehicle.name}`}
    >
      <View style={[styles.rowIcon, { backgroundColor: vehicle.color + '22' }]}>
        <VehicleIcon type={vehicle.type} size={20} color={vehicle.color} />
      </View>
      <View style={styles.rowInfo}>
        <View style={styles.rowTop}>
          <Text style={[styles.plate, { color: theme.text, fontVariant: ['tabular-nums'] }]}>
            {vehicle.plate}
          </Text>
          <StatusPill status={vehicle.status} small />
        </View>
        <Text style={[styles.driver, { color: theme.textSec }]} numberOfLines={1}>
          {vehicle.driver} · {vehicle.location}
        </Text>
      </View>
      <View style={styles.rowRight}>
        <Text style={[styles.speed, { color: theme.text, fontVariant: ['tabular-nums'] }]}>
          {vehicle.speed} <Text style={{ fontSize: 10, color: theme.textTer }}>km/h</Text>
        </Text>
        <Text style={[styles.update, { color: theme.textTer }]}>
          {formatRelativeTime(new Date(vehicle.lastUpdate).getTime())}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export function FleetBottomSheet({ vehicles, selectedId, onSelect, bottomSheetRef }: Props) {
  const { theme } = useTheme();
  const selected = vehicles.find((v) => v.id === selectedId) ?? vehicles[0];

  return (
    <SimpleBottomSheet
      ref={bottomSheetRef}
      snapHeights={SNAP_HEIGHTS}
      initialIndex={0}
      backgroundColor={theme.surface}
      handleColor={theme.borderStrong}
    >
      {selected && (
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={[styles.headerIcon, { backgroundColor: selected.color }]}>
              <VehicleIcon type={selected.type} size={20} color="#fff" />
            </View>
            <View style={styles.headerMeta}>
              <Text style={[styles.headerName, { color: theme.text }]}>{selected.name}</Text>
              <Text style={[styles.headerPlate, { color: theme.textSec, fontVariant: ['tabular-nums'] }]}>
                {selected.plate} · {selected.driver}
              </Text>
              <Text style={[styles.headerLocation, { color: theme.textTer }]} numberOfLines={1}>
                {selected.location}
              </Text>
            </View>
          </View>
          <StatusPill status={selected.status} />
        </View>
      )}

      {selected && (
        <View style={styles.kpiRow}>
          <KpiBox label="Carburant" value={`${Math.round(selected.fuel)}%`} />
          <KpiBox label="Distance" value={formatDistance(selected.distanceToday)} />
          <KpiBox label="Vitesse moy." value={`${selected.avgSpeed} km/h`} accent />
        </View>
      )}

      <FlatList
        data={vehicles}
        keyExtractor={(v) => v.id}
        renderItem={({ item }) => (
          <VehicleRow
            vehicle={item}
            selected={item.id === selectedId}
            onPress={() => onSelect(item.id)}
          />
        )}
        showsVerticalScrollIndicator={false}
        style={styles.list}
      />
    </SimpleBottomSheet>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingBottom: 12,
  },
  headerLeft: { flexDirection: 'row', gap: 12, flex: 1 },
  headerIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  headerMeta: { flex: 1 },
  headerName: { fontSize: 16, fontWeight: '700' },
  headerPlate: { fontSize: 13, fontWeight: '500', marginTop: 1 },
  headerLocation: { fontSize: 12, marginTop: 1 },
  kpiRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginBottom: 12 },
  kpi: { flex: 1, borderRadius: RADIUS.sm, borderWidth: 1, padding: 10, alignItems: 'center' },
  kpiValue: { fontSize: 18, fontWeight: '700' },
  kpiLabel: { fontSize: 11, marginTop: 2 },
  list: { flex: 1 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 10,
    borderBottomWidth: 1, borderLeftWidth: 3,
  },
  rowIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  rowInfo: { flex: 1 },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  plate: { fontSize: 14, fontWeight: '700' },
  driver: { fontSize: 12, marginTop: 2 },
  rowRight: { alignItems: 'flex-end' },
  speed: { fontSize: 15, fontWeight: '700' },
  update: { fontSize: 11, marginTop: 2 },
});

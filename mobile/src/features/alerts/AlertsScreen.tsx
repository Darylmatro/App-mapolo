import React, { useMemo } from 'react';
import {
  View, Text, StyleSheet, SectionList, TouchableOpacity, SectionListData,
} from 'react-native';
import { useAlertsStore } from '@/stores/alerts.store';
import { useTheme } from '@/shared/theme/ThemeContext';
import { FleetAlert, AlertSeverity } from '@/domain/types';
import { ALERT_SEVERITY_META } from '@/domain/constants';
import { AlertTypeIcon } from '@/shared/icons/AlertTypeIcon';
import { RADIUS, SHADOW } from '@/shared/theme/tokens';
import { formatGroupDate, formatTime } from '@/utils/formatters';

type SeverityFilter = AlertSeverity | 'all';
const SEVERITY_FILTERS: Array<{ key: SeverityFilter; label: string }> = [
  { key: 'all',     label: 'Toutes' },
  { key: 'danger',  label: 'Critiques' },
  { key: 'warning', label: 'Avert.' },
  { key: 'info',    label: 'Infos' },
];

function FilterChip({ label, active, color, onPress }: {
  label: string; active: boolean; color: string; onPress: () => void;
}) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        { backgroundColor: active ? color : theme.surface2, borderColor: active ? color : theme.border },
      ]}
      onPress={onPress}
      accessibilityLabel={`Filtrer ${label}`}
    >
      <Text style={[styles.chipText, { color: active ? '#fff' : theme.textSec }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function AlertCard({ alert }: { alert: FleetAlert }) {
  const { theme } = useTheme();
  const { markRead } = useAlertsStore();
  const meta = ALERT_SEVERITY_META[alert.severity];
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
      onPress={() => { if (alert.unread) markRead(alert.id); }}
      accessibilityLabel={alert.title}
    >
      <View style={[styles.severityBar, { backgroundColor: meta.color }]} />
      <View style={[styles.iconWrap, { backgroundColor: meta.bg }]}>
        <AlertTypeIcon type={alert.type} size={18} color={meta.color} />
      </View>
      <View style={styles.cardBody}>
        <View style={styles.cardTop}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>{alert.title}</Text>
          <Text style={[styles.cardTime, { color: theme.textTer }]}>{formatTime(alert.timestamp)}</Text>
        </View>
        <Text style={[styles.cardDetail, { color: theme.textSec }]} numberOfLines={1}>
          {alert.detail}
        </Text>
        <View style={styles.cardFooter}>
          <View style={[styles.plateBadge, { backgroundColor: theme.surface2, borderColor: theme.border }]}>
            <Text style={[styles.plateText, { color: theme.textSec, fontVariant: ['tabular-nums'] }]}>
              {alert.vehiclePlate}
            </Text>
          </View>
          {alert.unread && <View style={[styles.unreadDot, { backgroundColor: theme.info }]} />}
        </View>
      </View>
    </TouchableOpacity>
  );
}

interface Section { title: string; data: FleetAlert[] }

export function AlertsScreen() {
  const { theme } = useTheme();
  const { alerts, filter, setFilter, markAllRead } = useAlertsStore();
  const unread = alerts.filter((a) => a.unread).length;

  const filtered = useMemo(
    () => (filter === 'all' ? alerts : alerts.filter((a) => a.severity === filter)),
    [alerts, filter]
  );

  const sections: Section[] = useMemo(() => {
    const groups = new Map<string, FleetAlert[]>();
    for (const a of filtered) {
      const key = formatGroupDate(a.timestamp);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(a);
    }
    return Array.from(groups.entries()).map(([title, data]) => ({ title, data }));
  }, [filtered]);

  const counts = useMemo(() => {
    const c: Partial<Record<SeverityFilter, number>> = { all: alerts.length };
    for (const a of alerts) c[a.severity] = (c[a.severity] ?? 0) + 1;
    return c;
  }, [alerts]);

  return (
    <View style={[styles.root, { backgroundColor: theme.bg }]}>
      {/* Summary bar */}
      <View style={[styles.summaryBar, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
        <Text style={[styles.summaryText, { color: theme.textSec }]}>
          <Text style={[styles.summaryCount, { color: theme.danger, fontVariant: ['tabular-nums'] }]}>{unread}</Text>
          {' '}non lues · {alerts.length} au total
        </Text>
        <TouchableOpacity onPress={markAllRead} accessibilityLabel="Tout marquer comme lu">
          <Text style={[styles.markAll, { color: theme.accent }]}>Tout lire</Text>
        </TouchableOpacity>
      </View>

      {/* Filter chips */}
      <View style={[styles.filtersRow, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
        {SEVERITY_FILTERS.map(({ key, label }) => {
          const color = key === 'all' ? theme.accent
            : key === 'danger' ? theme.danger
            : key === 'warning' ? theme.warning
            : theme.info;
          return (
            <View key={key} style={styles.chipWrap}>
              <FilterChip
                label={`${label}${counts[key] !== undefined ? ` ${counts[key]}` : ''}`}
                active={filter === key}
                color={color}
                onPress={() => setFilter(key)}
              />
            </View>
          );
        })}
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AlertCard alert={item} />}
        renderSectionHeader={({ section }) => (
          <View style={[styles.sectionHeader, { backgroundColor: theme.bg }]}>
            <Text style={[styles.sectionTitle, { color: theme.textSec }]}>{section.title}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ color: theme.textTer, fontStyle: 'italic' }}>Aucune alerte.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  summaryBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1,
  },
  summaryText: { fontSize: 13 },
  summaryCount: { fontWeight: '700' },
  markAll: { fontSize: 13, fontWeight: '600' },
  filtersRow: {
    flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 8,
    gap: 6, borderBottomWidth: 1,
  },
  chipWrap: { flex: 1 },
  chip: {
    borderRadius: RADIUS.pill, borderWidth: 1,
    paddingHorizontal: 8, paddingVertical: 5, alignItems: 'center',
  },
  chipText: { fontSize: 12, fontWeight: '600' },
  listContent: { padding: 12, gap: 8, paddingBottom: 32 },
  sectionHeader: { paddingVertical: 6, paddingHorizontal: 4 },
  sectionTitle: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  card: {
    borderRadius: RADIUS.md, borderWidth: 1,
    flexDirection: 'row', alignItems: 'center', overflow: 'hidden',
    ...SHADOW.card,
  },
  severityBar: { width: 3, alignSelf: 'stretch' },
  iconWrap: {
    width: 40, height: 40, margin: 10,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  cardBody: { flex: 1, paddingRight: 12, paddingVertical: 10 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardTitle: { fontSize: 14, fontWeight: '700', flex: 1 },
  cardTime: { fontSize: 11, marginLeft: 8, marginTop: 1 },
  cardDetail: { fontSize: 12, marginTop: 2 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 8 },
  plateBadge: {
    borderRadius: 6, borderWidth: 1, paddingHorizontal: 6, paddingVertical: 2,
  },
  plateText: { fontSize: 11, fontWeight: '600' },
  unreadDot: { width: 8, height: 8, borderRadius: 4 },
  empty: { padding: 40, alignItems: 'center' },
});

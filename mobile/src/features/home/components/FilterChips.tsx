import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { VehicleType } from '@/domain/types';
import { TYPE_LABEL } from '@/domain/constants';
import { useTheme } from '@/shared/theme/ThemeContext';
import { RADIUS } from '@/shared/theme/tokens';

type Filter = VehicleType | 'all';

const FILTERS: Array<{ key: Filter; label: string }> = [
  { key: 'all',   label: 'Tous' },
  { key: 'car',   label: TYPE_LABEL.car },
  { key: 'van',   label: TYPE_LABEL.van },
  { key: 'truck', label: TYPE_LABEL.truck },
  { key: 'trike', label: TYPE_LABEL.trike },
];

interface Props {
  active: Filter;
  counts: Partial<Record<Filter, number>>;
  onChange: (f: Filter) => void;
}

export function FilterChips({ active, counts, onChange }: Props) {
  const { theme } = useTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {FILTERS.map(({ key, label }) => {
        const isActive = active === key;
        const count = counts[key];
        return (
          <TouchableOpacity
            key={key}
            style={[
              styles.chip,
              { backgroundColor: isActive ? theme.accent : theme.surface, borderColor: theme.border },
            ]}
            onPress={() => onChange(key)}
            accessibilityLabel={`Filtrer par ${label}`}
          >
            <Text style={[styles.label, { color: isActive ? '#fff' : theme.textSec }]}>
              {label}
            </Text>
            {count !== undefined && (
              <View style={[styles.badge, { backgroundColor: isActive ? 'rgba(255,255,255,0.3)' : theme.border }]}>
                <Text style={[styles.badgeText, { color: isActive ? '#fff' : theme.textTer }]}>
                  {count}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 16, gap: 8, paddingVertical: 4 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: RADIUS.pill, borderWidth: 1,
  },
  label: { fontSize: 13, fontWeight: '600' },
  badge: {
    minWidth: 18, height: 18, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
  },
  badgeText: { fontSize: 11, fontWeight: '700' },
});

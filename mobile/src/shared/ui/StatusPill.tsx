import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { VehicleStatus } from '@/domain/types';
import { STATUS_META } from '@/domain/constants';
import { RADIUS } from '@/shared/theme/tokens';

interface Props { status: VehicleStatus; small?: boolean }

export function StatusPill({ status, small }: Props) {
  const meta = STATUS_META[status];
  return (
    <View style={[styles.pill, { backgroundColor: meta.bg }, small && styles.small]}>
      <View style={[styles.dot, { backgroundColor: meta.color }]} />
      <Text style={[styles.label, { color: meta.color }, small && styles.labelSmall]}>
        {meta.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  small: { paddingHorizontal: 7, paddingVertical: 3 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  label: { fontSize: 13, fontWeight: '600' },
  labelSmall: { fontSize: 11 },
});

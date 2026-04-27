import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Rect, G } from 'react-native-svg';
import { useTheme } from '@/shared/theme/ThemeContext';
import { RADIUS } from '@/shared/theme/tokens';

const DAYS_7 = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

function mockWeekData(seed: number) {
  return DAYS_7.map((_, i) => Math.round(30 + ((seed * (i + 1)) % 80)));
}

interface Props { vehicleId: string; weekTotal: number }

export function DistanceChart({ vehicleId, weekTotal }: Props) {
  const { theme } = useTheme();
  const [range, setRange] = useState<'7j' | '30j'>('7j');
  const data = mockWeekData(vehicleId.charCodeAt(1) + 1);
  const max = Math.max(...data);
  const W = 240;
  const H = 80;
  const barW = 24;
  const gap = (W - data.length * barW) / (data.length + 1);
  const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>Distance</Text>
          <Text style={[styles.total, { color: theme.textSec, fontVariant: ['tabular-nums'] }]}>
            {weekTotal} km cette semaine
          </Text>
        </View>
        <View style={styles.toggle}>
          {(['7j', '30j'] as const).map((r) => (
            <TouchableOpacity
              key={r}
              style={[
                styles.toggleBtn,
                { backgroundColor: range === r ? theme.accent : theme.surface2, borderColor: theme.border },
              ]}
              onPress={() => setRange(r)}
            >
              <Text style={[styles.toggleText, { color: range === r ? '#fff' : theme.textSec }]}>{r}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <Svg width={W} height={H} style={styles.chart}>
        <G>
          {data.map((val, i) => {
            const h = (val / max) * (H - 16);
            const x = gap + i * (barW + gap);
            const isToday = i === todayIdx;
            return (
              <Rect
                key={i}
                x={x} y={H - h - 16} width={barW} height={h}
                rx={6}
                fill={isToday ? theme.accent : theme.accent + '44'}
              />
            );
          })}
        </G>
      </Svg>
      <View style={styles.labels}>
        {DAYS_7.map((d, i) => (
          <Text
            key={i}
            style={[
              styles.dayLabel,
              { color: i === todayIdx ? theme.accent : theme.textTer },
              i === todayIdx && { fontWeight: '700' },
            ]}
          >
            {d}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: RADIUS.card, borderWidth: 1, padding: 16, marginBottom: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  title: { fontSize: 15, fontWeight: '700' },
  total: { fontSize: 13, marginTop: 2 },
  toggle: { flexDirection: 'row', gap: 4 },
  toggleBtn: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: RADIUS.pill, borderWidth: 1,
  },
  toggleText: { fontSize: 12, fontWeight: '600' },
  chart: { alignSelf: 'center' },
  labels: {
    flexDirection: 'row', justifyContent: 'space-around', marginTop: 4, paddingHorizontal: 4,
  },
  dayLabel: { fontSize: 11, textAlign: 'center', flex: 1 },
});

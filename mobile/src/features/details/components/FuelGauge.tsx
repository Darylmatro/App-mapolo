import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useTheme } from '@/shared/theme/ThemeContext';

const R = 54;
const CX = 70;
const CY = 70;
const START_ANGLE = 210;
const END_ANGLE = -30;
const ARC_SPAN = 240;

function polarToCartesian(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const s = polarToCartesian(cx, cy, r, endDeg);
  const e = polarToCartesian(cx, cy, r, startDeg);
  const large = startDeg - endDeg > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 0 ${e.x} ${e.y}`;
}

interface Props { fuel: number }

export function FuelGauge({ fuel }: Props) {
  const { theme } = useTheme();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: fuel / 100,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  }, [fuel]);

  const color = fuel > 50 ? theme.success : fuel > 20 ? theme.warning : theme.danger;
  const filledAngle = (fuel / 100) * ARC_SPAN;
  const trackPath = describeArc(CX, CY, R, START_ANGLE, END_ANGLE);
  const fillPath = describeArc(CX, CY, R, START_ANGLE, START_ANGLE - filledAngle);

  return (
    <View style={styles.container}>
      <Svg width={140} height={100} viewBox="0 0 140 100">
        <Path d={trackPath} stroke={theme.border} strokeWidth={10} fill="none" strokeLinecap="round" />
        <Path d={fillPath} stroke={color} strokeWidth={10} fill="none" strokeLinecap="round" />
        <Circle cx={CX} cy={CY} r={28} fill={theme.surface2} />
      </Svg>
      <View style={styles.overlay}>
        <Text style={[styles.value, { color: theme.text, fontVariant: ['tabular-nums'] }]}>
          {Math.round(fuel)}%
        </Text>
        <Text style={[styles.label, { color: theme.textSec }]}>Carburant</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  overlay: {
    position: 'absolute', bottom: 12,
    alignItems: 'center',
  },
  value: { fontSize: 22, fontWeight: '800' },
  label: { fontSize: 11, marginTop: 1 },
});

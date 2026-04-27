import React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { VehicleType } from '@/domain/types';

interface Props { type: VehicleType; size?: number; color?: string }

export function VehicleIcon({ type, size = 18, color = '#fff' }: Props) {
  switch (type) {
    case 'car':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M5 11L7 5h10l2 6" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
          <Rect x="3" y="11" width="18" height="7" rx="2" stroke={color} strokeWidth={1.8} />
          <Circle cx="7.5" cy="18" r="2" fill={color} />
          <Circle cx="16.5" cy="18" r="2" fill={color} />
        </Svg>
      );
    case 'van':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M2 10L5 5h12l3 5" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
          <Rect x="2" y="10" width="20" height="8" rx="2" stroke={color} strokeWidth={1.8} />
          <Circle cx="7" cy="18" r="2" fill={color} />
          <Circle cx="17" cy="18" r="2" fill={color} />
          <Path d="M14 5v5" stroke={color} strokeWidth={1.5} />
        </Svg>
      );
    case 'truck':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x="2" y="7" width="14" height="11" rx="1.5" stroke={color} strokeWidth={1.8} />
          <Path d="M16 10h4l2 4v4h-6V10z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
          <Circle cx="6" cy="19" r="2" fill={color} />
          <Circle cx="18" cy="19" r="2" fill={color} />
        </Svg>
      );
    case 'trike':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="17" r="3" stroke={color} strokeWidth={1.8} />
          <Circle cx="4" cy="17" r="2.5" stroke={color} strokeWidth={1.8} />
          <Circle cx="20" cy="17" r="2.5" stroke={color} strokeWidth={1.8} />
          <Path d="M12 14V9l-4 2M12 9l4 2" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
          <Path d="M4 14.5l8-5.5M20 14.5L12 9" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
        </Svg>
      );
  }
}

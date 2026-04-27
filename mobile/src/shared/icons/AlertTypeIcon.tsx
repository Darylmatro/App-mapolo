import React from 'react';
import Svg, { Path, Circle, Polyline } from 'react-native-svg';
import { AlertType } from '@/domain/types';

interface Props { type: AlertType; size?: number; color?: string }

export function AlertTypeIcon({ type, size = 18, color = '#B8543F' }: Props) {
  switch (type) {
    case 'speed':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" stroke={color} strokeWidth={1.8} />
          <Path d="M12 12L8 8" stroke={color} strokeWidth={2} strokeLinecap="round" />
          <Circle cx="12" cy="12" r="1.5" fill={color} />
        </Svg>
      );
    case 'fuel':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M5 22V4a1 1 0 011-1h8a1 1 0 011 1v8h2a2 2 0 012 2v4a2 2 0 01-2 2h-2" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
          <Path d="M9 8h4" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
        </Svg>
      );
    case 'geofence':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="10" r="4" stroke={color} strokeWidth={1.8} />
          <Path d="M12 2v2M12 18v2M2 10h2M18 10h2" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
          <Path d="M12 14c-4 2-7 4-7 6h14c0-2-3-4-7-6z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
        </Svg>
      );
    case 'maintenance':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l2.7-2.7a5 5 0 01-6.4 7.4L8 19a2 2 0 01-3-3l5.4-6c-1.8-2-1.7-5 .3-6.9l2.7 2.7c.4.4 1 .4 1.4 0z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
        </Svg>
      );
    case 'engine':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Polyline points="1 6 1 10 5 10" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M3.5 10A9 9 0 1114 3" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
          <Path d="M12 8v4l3 3" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'trip':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M3 12h18M15 6l6 6-6 6" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
  }
}

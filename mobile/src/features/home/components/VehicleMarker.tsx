import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Marker } from 'react-native-maps';
import { Vehicle } from '@/domain/types';
import { VehicleIcon } from '@/shared/icons/VehicleIcon';

interface Props {
  vehicle: Vehicle;
  selected: boolean;
  onPress: () => void;
}

export function VehicleMarker({ vehicle, selected, onPress }: Props) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (vehicle.status === 'moving' && selected) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1.6, duration: 900, useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulse.stopAnimation();
      pulse.setValue(1);
    }
  }, [vehicle.status, selected]);

  return (
    <Marker
      coordinate={{ latitude: vehicle.position.lat, longitude: vehicle.position.lng }}
      onPress={onPress}
      tracksViewChanges={false}
      anchor={{ x: 0.5, y: 0.5 }}
    >
      <View style={styles.container}>
        {vehicle.status === 'moving' && selected && (
          <Animated.View
            style={[
              styles.pulse,
              { backgroundColor: vehicle.color + '33', transform: [{ scale: pulse }] },
            ]}
          />
        )}
        <View
          style={[
            styles.marker,
            { backgroundColor: vehicle.color },
            selected && styles.selectedMarker,
          ]}
        >
          <VehicleIcon type={vehicle.type} size={16} color="#fff" />
        </View>
        {/* Heading arrow */}
        <View
          style={[
            styles.arrow,
            {
              borderBottomColor: vehicle.color,
              transform: [{ rotate: `${vehicle.heading}deg` }],
            },
          ]}
        />
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', width: 56, height: 56 },
  pulse: {
    position: 'absolute', width: 44, height: 44, borderRadius: 22,
  },
  marker: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#fff',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2, shadowRadius: 4, elevation: 4,
  },
  selectedMarker: { width: 42, height: 42, borderRadius: 21, borderWidth: 3 },
  arrow: {
    position: 'absolute', top: 2,
    width: 0, height: 0,
    borderLeftWidth: 5, borderRightWidth: 5, borderBottomWidth: 8,
    borderLeftColor: 'transparent', borderRightColor: 'transparent',
  },
});

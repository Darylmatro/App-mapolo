import React, {
  useRef, useEffect, useImperativeHandle, forwardRef, useCallback,
} from 'react';
import { View, Animated, PanResponder, Dimensions, StyleSheet } from 'react-native';

const { height: SCREEN_H } = Dimensions.get('window');

export interface SimpleBottomSheetRef {
  snapToIndex: (index: number) => void;
}

interface Props {
  snapHeights: number[];
  initialIndex?: number;
  backgroundColor: string;
  handleColor: string;
  children: React.ReactNode;
}

const SimpleBottomSheet = forwardRef<SimpleBottomSheetRef, Props>(
  ({ snapHeights, initialIndex = 0, backgroundColor, handleColor, children }, ref) => {
    const translateY = useRef(
      new Animated.Value(SCREEN_H - snapHeights[initialIndex])
    ).current;
    const currentIndex = useRef(initialIndex);

    const snapTo = useCallback(
      (index: number) => {
        currentIndex.current = index;
        Animated.spring(translateY, {
          toValue: SCREEN_H - snapHeights[index],
          useNativeDriver: true,
          damping: 22,
          stiffness: 130,
          mass: 0.9,
        }).start();
      },
      [snapHeights]
    );

    useImperativeHandle(ref, () => ({ snapToIndex: snapTo }), [snapTo]);

    useEffect(() => { snapTo(initialIndex); }, []);

    const panResponder = useRef(
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, { dy }) => Math.abs(dy) > 6,
        onPanResponderMove: (_, { dy }) => {
          const base = SCREEN_H - snapHeights[currentIndex.current];
          const clamped = Math.max(SCREEN_H - snapHeights[snapHeights.length - 1], base + dy);
          translateY.setValue(clamped);
        },
        onPanResponderRelease: (_, { dy, vy }) => {
          const targetH = snapHeights[currentIndex.current] - dy;
          let nearest = 0;
          let minDist = Infinity;
          snapHeights.forEach((h, i) => {
            const d = Math.abs(h - targetH);
            if (d < minDist) { minDist = d; nearest = i; }
          });
          if (vy > 1.5 && nearest > 0) nearest--;
          if (vy < -1.5 && nearest < snapHeights.length - 1) nearest++;
          snapTo(nearest);
        },
      })
    ).current;

    return (
      <Animated.View
        style={[
          styles.sheet,
          { backgroundColor, transform: [{ translateY }] },
        ]}
      >
        <View style={styles.dragHandle} {...panResponder.panHandlers}>
          <View style={[styles.handle, { backgroundColor: handleColor }]} />
        </View>
        {children}
      </Animated.View>
    );
  }
);

export default SimpleBottomSheet;

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute', left: 0, right: 0, bottom: 0,
    height: SCREEN_H,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12, shadowRadius: 14, elevation: 12,
  },
  dragHandle: { alignItems: 'center', paddingTop: 10, paddingBottom: 4, paddingHorizontal: 40 },
  handle: { width: 40, height: 4, borderRadius: 2 },
});

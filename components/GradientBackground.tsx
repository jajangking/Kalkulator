import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const GradientBackground: React.FC = () => {
  const hue = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: `hsl(${hue.value}, 70%, 15%)`,
    };
  });

  React.useEffect(() => {
    hue.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 2000, easing: Easing.linear }),
        withTiming(60, { duration: 2000, easing: Easing.linear }),
        withTiming(120, { duration: 2000, easing: Easing.linear }),
        withTiming(180, { duration: 2000, easing: Easing.linear }),
        withTiming(240, { duration: 2000, easing: Easing.linear }),
        withTiming(300, { duration: 2000, easing: Easing.linear })
      ),
      -1 // ulang selamanya
    );
  }, [hue]);

  return <Animated.View style={[styles.container, animatedStyle]} />;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
});

export default GradientBackground;
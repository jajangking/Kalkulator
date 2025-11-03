import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withRepeat,
  withSequence
} from 'react-native-reanimated';

interface ButtonGlassProps {
  label: string;
  onPress: () => void;
  backgroundColor?: string;
  textColor?: string;
  size?: 'normal' | 'wide';
}

const ButtonGlass: React.FC<ButtonGlassProps> = ({ 
  label, 
  onPress, 
  backgroundColor = 'rgba(255, 255, 255, 0.15)',
  textColor = '#fff',
  size = 'normal'
}) => {
  const scale = useSharedValue(1);
  const hue = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      backgroundColor: `hsla(${hue.value}, 70%, 70%, 0.2)`,
    };
  });

  const handlePressIn = () => {
    // Efek haptik saat tombol ditekan
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    scale.value = withSpring(0.95, { damping: 20 });
    
    // Mulai animasi perubahan warna
    hue.value = withRepeat(
      withSequence(
        withSpring(0, { damping: 10 }),
        withSpring(60, { damping: 10 }),
        withSpring(120, { damping: 10 }),
        withSpring(180, { damping: 10 }),
        withSpring(240, { damping: 10 }),
        withSpring(300, { damping: 10 })
      ),
      -1,
      false
    );
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 20 });
    setTimeout(() => {
      hue.value = withSpring(0, { damping: 10 });
    }, 300);
  };

  return (
    <TouchableOpacity
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      activeOpacity={1}
    >
      <Animated.View 
        style={[
          styles.button,
          animatedStyle,
          size === 'wide' && styles.wideButton
        ]}
      >
        <Text style={[styles.buttonText, { color: textColor }]}>
          {label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 3,
  },
  wideButton: {
    width: 156, // Lebar untuk dua tombol + margin
  },
  buttonText: {
    fontSize: 28,
    fontWeight: '400',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default ButtonGlass;
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';

interface DisplayGlassProps {
  displayValue: string;
  expression: string;
}

const DisplayGlass: React.FC<DisplayGlassProps> = ({ displayValue, expression }) => {
  return (
    <View style={styles.container}>
      <Animated.View style={styles.glassContainer}>
        {/* Tampilan untuk ekspresi perhitungan */}
        <Text style={styles.expressionText} numberOfLines={1} adjustsFontSizeToFit>
          {expression}
        </Text>
        {/* Tampilan untuk hasil perhitungan */}
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
          {displayValue}
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: 20,
  },
  glassContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(10px)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 5,
  },
  expressionText: {
    fontSize: 24,
    fontWeight: '300',
    textAlign: 'right',
    color: 'rgba(255, 255, 255, 0.8)',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
    minHeight: 30,
    marginBottom: 5,
  },
  displayText: {
    fontSize: 48,
    fontWeight: '300',
    textAlign: 'right',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
});

export default DisplayGlass;
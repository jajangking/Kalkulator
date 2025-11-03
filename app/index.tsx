import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import DisplayGlass from '@/components/DisplayGlass';
import ButtonGlass from '@/components/ButtonGlass';
import useCalculator from '@/hooks/useCalculator';
import GradientBackground from '@/components/GradientBackground';

export default function CalculatorScreen() {
  const {
    displayValue,
    expression,
    clearAll,
    inputDigit,
    inputDecimal,
    inputPercent,
    performOperation,
    performEquals,
    backspace,
  } = useCalculator();

  return (
    <SafeAreaView style={styles.container}>
      <GradientBackground />
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <DisplayGlass displayValue={displayValue} expression={expression} />
        
        <View style={styles.row}>
          <ButtonGlass label="C" onPress={clearAll} backgroundColor="rgba(255, 105, 180, 0.3)" />
          <ButtonGlass label="⌫" onPress={backspace} backgroundColor="rgba(255, 105, 180, 0.3)" />
          <ButtonGlass label="%" onPress={inputPercent} backgroundColor="rgba(255, 105, 180, 0.3)" />
          <ButtonGlass label="÷" onPress={() => performOperation('÷')} backgroundColor="rgba(255, 200, 129, 0.3)" textColor="#fff" />
        </View>
        
        <View style={styles.row}>
          <ButtonGlass label="7" onPress={() => inputDigit('7')} />
          <ButtonGlass label="8" onPress={() => inputDigit('8')} />
          <ButtonGlass label="9" onPress={() => inputDigit('9')} />
          <ButtonGlass label="×" onPress={() => performOperation('×')} backgroundColor="rgba(255, 200, 129, 0.3)" textColor="#fff" />
        </View>
        
        <View style={styles.row}>
          <ButtonGlass label="4" onPress={() => inputDigit('4')} />
          <ButtonGlass label="5" onPress={() => inputDigit('5')} />
          <ButtonGlass label="6" onPress={() => inputDigit('6')} />
          <ButtonGlass label="-" onPress={() => performOperation('-')} backgroundColor="rgba(255, 200, 129, 0.3)" textColor="#fff" />
        </View>
        
        <View style={styles.row}>
          <ButtonGlass label="1" onPress={() => inputDigit('1')} />
          <ButtonGlass label="2" onPress={() => inputDigit('2')} />
          <ButtonGlass label="3" onPress={() => inputDigit('3')} />
          <ButtonGlass label="+" onPress={() => performOperation('+')} backgroundColor="rgba(255, 200, 129, 0.3)" textColor="#fff" />
        </View>
        
        <View style={styles.row}>
          <ButtonGlass label="0" onPress={() => inputDigit('0')} size="wide" />
          <ButtonGlass label="." onPress={inputDecimal} />
          <ButtonGlass label="=" onPress={performEquals} backgroundColor="rgba(100, 200, 255, 0.3)" textColor="#fff" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 40,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
});
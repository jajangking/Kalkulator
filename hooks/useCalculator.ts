import { useState, useCallback } from 'react';
import { formatDisplayValue, formatNumber } from '@/utils/formatNumber';

const useCalculator = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [expression, setExpression] = useState('');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const clearAll = useCallback(() => {
    setDisplayValue('0');
    setExpression('');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  }, []);

  const inputDigit = useCallback((digit: string) => {
    if (waitingForOperand) {
      setDisplayValue(digit);
      setExpression(prev => prev + digit);
      setWaitingForOperand(false);
    } else {
      const newValue = displayValue === '0' ? digit : displayValue + digit;
      setDisplayValue(formatDisplayValue(newValue));
      setExpression(prev => prev + digit);
    }
  }, [displayValue, waitingForOperand]);

  const inputDecimal = useCallback(() => {
    if (waitingForOperand) {
      setDisplayValue('0.');
      setExpression(prev => prev + '0.');
      setWaitingForOperand(false);
    } else if (!displayValue.includes('.')) {
      const newValue = displayValue + '.';
      setDisplayValue(newValue);
      setExpression(prev => prev + '.');
    }
  }, [displayValue, waitingForOperand]);

  const toggleSign = useCallback(() => {
    const value = parseFloat(displayValue.replace(/\./g, '')); // Hapus titik sebelum konversi
    const newValue = -value;
    setDisplayValue(formatNumber(newValue));
    
    // Perbarui ekspresi dengan mengganti angka terakhir dengan versi negatifnya
    setExpression(prev => {
      // Ganti angka terakhir di akhir ekspresi dengan versi negatifnya
      const lastNumber = /(-?[\d.]+)$/.exec(prev)?.[0];
      if (lastNumber) {
        const lastNumberValue = parseFloat(lastNumber.replace(/\./g, ''));
        const formattedNewValue = formatNumber(-lastNumberValue);
        return prev.replace(/(-?[\d.]+)$/, formattedNewValue);
      }
      return prev;
    });
  }, [displayValue]);

  const inputPercent = useCallback(() => {
    const value = parseFloat(displayValue.replace(/\./g, '')); // Hapus titik sebelum konversi
    const newValue = value / 100;
    setDisplayValue(formatNumber(newValue));
    
    // Perbarui ekspresi dengan mengganti angka terakhir di akhir ekspresi
    setExpression(prev => {
      const lastNumber = /(-?[\d.]+)$/.exec(prev)?.[0];
      if (lastNumber) {
        const lastNumberValue = parseFloat(lastNumber.replace(/\./g, ''));
        const formattedNewValue = formatNumber(lastNumberValue / 100);
        return prev.replace(/(-?[\d.]+)$/, formattedNewValue);
      }
      return prev;
    });
  }, [displayValue]);

  const performOperation = useCallback((nextOperation: string) => {
    const inputValue = parseFloat(displayValue.replace(/\./g, '')); // Hapus titik sebelum konversi

    if (previousValue === null) {
      setPreviousValue(inputValue);
      setExpression(displayValue + nextOperation);
    } else if (operation) {
      const currentValue = previousValue || 0;
      let newValue: number;

      switch (operation) {
        case '+':
          newValue = currentValue + inputValue;
          break;
        case '-':
          newValue = currentValue - inputValue;
          break;
        case '×':
          newValue = currentValue * inputValue;
          break;
        case '÷':
          newValue = currentValue / inputValue;
          break;
        default:
          newValue = inputValue;
      }

      setPreviousValue(newValue);
      setDisplayValue(formatNumber(newValue));
      setExpression(formatNumber(newValue) + nextOperation);
    } else {
      // Jika tidak ada operasi sebelumnya, tambahkan operasi ke ekspresi saat ini
      setExpression(prev => prev + nextOperation);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  }, [displayValue, previousValue, operation]);

  const performEquals = useCallback(() => {
    if (operation === null || previousValue === null) {
      return;
    }

    const inputValue = parseFloat(displayValue.replace(/\./g, '')); // Hapus titik sebelum konversi
    let newValue: number;

    switch (operation) {
      case '+':
        newValue = previousValue + inputValue;
        break;
      case '-':
        newValue = previousValue - inputValue;
        break;
      case '×':
        newValue = previousValue * inputValue;
        break;
      case '÷':
        newValue = previousValue / inputValue;
        break;
      default:
        newValue = inputValue;
    }

    // Update ekspresi untuk menunjukkan perhitungan lengkap dengan angka yang diformat
    const formattedPreviousValue = formatNumber(previousValue);
    const formattedInputValue = formatNumber(inputValue);
    const fullExpression = `${formattedPreviousValue} ${operation} ${formattedInputValue} =`;
    setExpression(fullExpression);
    setDisplayValue(formatNumber(newValue));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  }, [displayValue, previousValue, operation]);

  const backspace = useCallback(() => {
    if (displayValue.length === 1 || (displayValue.length === 2 && displayValue.startsWith('-'))) {
      // Jika hanya tersisa satu digit (atau dua digit dengan tanda minus), kembali ke 0
      setDisplayValue('0');
    } else {
      // Hapus karakter terakhir, termasuk titik (.)
      const newValue = displayValue.slice(0, -1).replace(/\.$/, ''); // Juga hapus titik jika itu adalah karakter terakhir
      const cleanValue = newValue.replace(/\./g, ''); // Hapus semua titik untuk pengecekan
      if (cleanValue === '' || (cleanValue === '-' && newValue.startsWith('-'))) {
        setDisplayValue('0');
      } else {
        setDisplayValue(newValue === '-' ? '0' : newValue);
      }
    }
  }, [displayValue]);

  return {
    displayValue,
    expression,
    clearAll,
    inputDigit,
    inputDecimal,
    toggleSign,
    inputPercent,
    performOperation,
    performEquals,
    backspace,
  };
};

export default useCalculator;
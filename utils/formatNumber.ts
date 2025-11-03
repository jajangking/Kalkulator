export const formatNumber = (num: number): string => {
  // Format angka dengan titik sebagai pemisah ribuan
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

export const formatDisplayValue = (value: string): string => {
  // Hapus semua titik yang sudah ada
  const cleanValue = value.replace(/\./g, '');
  
  // Konversi ke angka, format, lalu kembali ke string
  const num = parseFloat(cleanValue);
  
  if (isNaN(num)) {
    return value;
  }
  
  // Format dengan titik ribuan
  return formatNumber(num);
};
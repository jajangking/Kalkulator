# Kalkulator Glassmorphism

Kalkulator modern dengan gaya glassmorphism yang indah dan penuh animasi warna.

## Fitur Utama

### 1. Desain Glassmorphism
- Efek transparansi dan blur yang elegan
- Animasi perubahan warna dinamis di latar belakang
- Animasi tombol saat ditekan

### 2. Umpan Balik Haptik
- Getaran lembut saat menekan tombol
- Memberikan pengalaman interaktif yang menyenangkan

### 3. Tampilan Proses Perhitungan
- Menampilkan ekspresi perhitungan di baris atas
- Contoh: "8 + 8 =" diikuti dengan hasil "16"

### 4. Format Angka Ribuan
- Angka besar ditampilkan dengan titik pemisah ribuan
- Contoh: 1000 ditampilkan sebagai 1.000, 1000000 sebagai 1.000.000

### 5. Tombol Hapus Satu Angka
- Tombol backspace (⌫) untuk menghapus satu digit terakhir
- Mempermudah koreksi kesalahan input

### 6. Operasi Lengkap
- Operasi dasar: tambah (+), kurang (-), kali (×), bagi (÷)
- Fungsi persentase (%)
- Tombol clear (C) untuk mengulang perhitungan
- Fungsi desimal (.)

## Panduan Penggunaan

1. Gunakan tombol angka (0-9) untuk memasukkan nilai
2. Gunakan tombol operasi (+, -, ×, ÷) untuk melakukan perhitungan
3. Tekan tombol "=" untuk melihat hasil
4. Gunakan tombol "C" untuk membersihkan semua
5. Gunakan tombol "⌫" untuk menghapus satu digit terakhir
6. Gunakan tombol "%" untuk menghitung persentase

## Struktur Proyek

- `app/index.tsx` - Halaman utama kalkulator
- `components/DisplayGlass.tsx` - Tampilan hasil dan ekspresi perhitungan
- `components/ButtonGlass.tsx` - Tombol kalkulator dengan efek glassmorphism
- `components/GradientBackground.tsx` - Latar belakang dengan animasi warna
- `hooks/useCalculator.ts` - Logika perhitungan kalkulator
- `utils/formatNumber.ts` - Fungsi untuk memformat angka dengan titik ribuan
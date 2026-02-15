// utils/constants.ts

import { LocationData } from '@/types/weather.types';

export const LOCATION_DATABASE: LocationData[] = [
  // DKI Jakarta
  { nama: 'Gambir', kota: 'Jakarta Pusat', provinsi: 'DKI Jakarta', adm4: '31.71.01.1001' },
  { nama: 'Tanah Abang', kota: 'Jakarta Pusat', provinsi: 'DKI Jakarta', adm4: '31.71.08.1001' },
  { nama: 'Menteng', kota: 'Jakarta Pusat', provinsi: 'DKI Jakarta', adm4: '31.71.05.1001' },
  { nama: 'Kemayoran', kota: 'Jakarta Pusat', provinsi: 'DKI Jakarta', adm4: '31.71.03.1001' },
  { nama: 'Kebayoran Baru', kota: 'Jakarta Selatan', provinsi: 'DKI Jakarta', adm4: '31.75.02.1001' },
  { nama: 'Tebet', kota: 'Jakarta Selatan', provinsi: 'DKI Jakarta', adm4: '31.75.08.1001' },
  { nama: 'Pasar Minggu', kota: 'Jakarta Selatan', provinsi: 'DKI Jakarta', adm4: '31.75.06.1001' },
  { nama: 'Cilandak', kota: 'Jakarta Selatan', provinsi: 'DKI Jakarta', adm4: '31.75.01.1001' },
  { nama: 'Pademangan', kota: 'Jakarta Utara', provinsi: 'DKI Jakarta', adm4: '31.72.03.1001' },
  { nama: 'Tanjung Priok', kota: 'Jakarta Utara', provinsi: 'DKI Jakarta', adm4: '31.72.06.1001' },
  { nama: 'Kelapa Gading', kota: 'Jakarta Utara', provinsi: 'DKI Jakarta', adm4: '31.72.02.1001' },
  { nama: 'Cakung', kota: 'Jakarta Timur', provinsi: 'DKI Jakarta', adm4: '31.73.01.1001' },
  { nama: 'Matraman', kota: 'Jakarta Timur', provinsi: 'DKI Jakarta', adm4: '31.73.05.1001' },
  { nama: 'Kebon Jeruk', kota: 'Jakarta Barat', provinsi: 'DKI Jakarta', adm4: '31.74.03.1001' },
  { nama: 'Grogol Petamburan', kota: 'Jakarta Barat', provinsi: 'DKI Jakarta', adm4: '31.74.02.1001' },
  
  // Jawa Barat
  { nama: 'Coblong', kota: 'Bandung', provinsi: 'Jawa Barat', adm4: '32.73.09.1001' },
  { nama: 'Bandung Wetan', kota: 'Bandung', provinsi: 'Jawa Barat', adm4: '32.73.05.1001' },
  { nama: 'Bogor Tengah', kota: 'Bogor', provinsi: 'Jawa Barat', adm4: '32.71.04.1001' },
  { nama: 'Bogor Utara', kota: 'Bogor', provinsi: 'Jawa Barat', adm4: '32.71.05.1001' },
  { nama: 'Bekasi Barat', kota: 'Bekasi', provinsi: 'Jawa Barat', adm4: '32.75.02.1001' },
  { nama: 'Bekasi Timur', kota: 'Bekasi', provinsi: 'Jawa Barat', adm4: '32.75.05.1001' },
  { nama: 'Depok', kota: 'Depok', provinsi: 'Jawa Barat', adm4: '32.76.01.1001' },
  { nama: 'Cimahi Tengah', kota: 'Cimahi', provinsi: 'Jawa Barat', adm4: '32.77.02.1001' },
  
  // Banten
  { nama: 'Serpong', kota: 'Tangerang Selatan', provinsi: 'Banten', adm4: '36.74.07.1001' },
  { nama: 'Ciputat', kota: 'Tangerang Selatan', provinsi: 'Banten', adm4: '36.74.01.1001' },
  { nama: 'Tangerang', kota: 'Tangerang', provinsi: 'Banten', adm4: '36.71.01.1001' },
  { nama: 'Serang', kota: 'Serang', provinsi: 'Banten', adm4: '36.73.06.1001' },
  
  // Jawa Tengah
  { nama: 'Semarang Tengah', kota: 'Semarang', provinsi: 'Jawa Tengah', adm4: '33.74.05.1001' },
  { nama: 'Semarang Barat', kota: 'Semarang', provinsi: 'Jawa Tengah', adm4: '33.74.04.1001' },
  { nama: 'Surakarta', kota: 'Surakarta', provinsi: 'Jawa Tengah', adm4: '33.72.01.1001' },
  
  // DI Yogyakarta
  { nama: 'Gondokusuman', kota: 'Yogyakarta', provinsi: 'DI Yogyakarta', adm4: '34.71.04.1001' },
  { nama: 'Kotagede', kota: 'Yogyakarta', provinsi: 'DI Yogyakarta', adm4: '34.71.06.1001' },
  
  // Jawa Timur
  { nama: 'Gubeng', kota: 'Surabaya', provinsi: 'Jawa Timur', adm4: '35.78.07.1001' },
  { nama: 'Tegalsari', kota: 'Surabaya', provinsi: 'Jawa Timur', adm4: '35.78.09.1001' },
  { nama: 'Malang', kota: 'Malang', provinsi: 'Jawa Timur', adm4: '35.73.05.1001' },
  
  // Sumatera Utara
  { nama: 'Medan Baru', kota: 'Medan', provinsi: 'Sumatera Utara', adm4: '12.71.08.1001' },
  { nama: 'Medan Kota', kota: 'Medan', provinsi: 'Sumatera Utara', adm4: '12.71.09.1001' },
  
  // Bali
  { nama: 'Denpasar Selatan', kota: 'Denpasar', provinsi: 'Bali', adm4: '51.71.03.1001' },
  { nama: 'Denpasar Timur', kota: 'Denpasar', provinsi: 'Bali', adm4: '51.71.04.1001' },
  
  // Sulawesi Selatan
  { nama: 'Makassar', kota: 'Makassar', provinsi: 'Sulawesi Selatan', adm4: '73.71.01.1001' },
  { nama: 'Mariso', kota: 'Makassar', provinsi: 'Sulawesi Selatan', adm4: '73.71.05.1001' },
  
  // Kalimantan Timur
  { nama: 'Balikpapan Utara', kota: 'Balikpapan', provinsi: 'Kalimantan Timur', adm4: '64.71.02.1001' },
  { nama: 'Samarinda Kota', kota: 'Samarinda', provinsi: 'Kalimantan Timur', adm4: '64.72.09.1001' },
];
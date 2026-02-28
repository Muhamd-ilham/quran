'use client';

import { useEffect } from 'react';

/**
 * Komponen Tracker: Menyimpan riwayat baca ke localStorage secara otomatis.
 * Digunakan di dalam halaman Detail Surah.
 */
export default function LastReadTracker({ 
  surah, 
  namaSurah, 
  currentVerse 
}: { 
  surah: any, 
  namaSurah: string, 
  currentVerse: number 
}) {
  useEffect(() => {
    // Pengaman: Pastikan kode hanya berjalan di sisi Client (Browser)
    if (typeof window !== 'undefined' && surah && namaSurah) {
      const data = {
        id: surah.number, // Mengambil nomor surah
        name: namaSurah,   // Mengambil nama surah yang sudah dibersihkan
        verse: currentVerse || 1 // Mengambil nomor ayat aktif dari scroll sensor
      };

      // Simpan objek ke dalam localStorage sebagai string JSON
      localStorage.setItem('lastRead', JSON.stringify(data));
      
      /** * Memicu event 'storage' secara manual.
       * Ini berguna agar komponen Dashboard di tab lain atau di halaman Beranda 
       * bisa langsung mendeteksi perubahan tanpa perlu refresh halaman.
       */
      window.dispatchEvent(new Event('storage'));
    }
  }, [surah, namaSurah, currentVerse]); // Re-run setiap kali ayat aktif berubah saat scroll

  return null; // Komponen ini hanya logika (invisible)
}
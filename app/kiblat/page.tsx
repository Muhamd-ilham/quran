'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function KiblatPage() {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [qibla, setQibla] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ambil lokasi GPS user
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setCoords({ lat, lng });

        // Panggil API hitung kiblat
        fetch(`https://api.aladhan.com/v1/qibla/${lat}/${lng}`)
          .then(res => res.json())
          .then(data => {
            setQibla(data.data.direction);
            setLoading(false);
          });
      }, () => {
        setLoading(false); // Handle jika user nolak GPS
      });
    }
  }, []);

  return (
    <main className="min-h-screen bg-white p-6 flex flex-col items-center justify-center text-center">
      <Link href="/" className="mb-10 text-slate-400 font-bold">← Kembali</Link>
      
      <div className="bg-blue-50 p-10 rounded-[3rem] border border-blue-100 w-full max-w-sm shadow-xl">
        <h1 className="text-2xl font-black text-slate-800 mb-2">Arah Kiblat</h1>
        <p className="text-sm text-slate-500 mb-8">Berdasarkan lokasi GPS kamu saat ini</p>

        {loading ? (
          <div className="animate-spin text-4xl mb-4">📍</div>
        ) : qibla ? (
          <div className="relative flex flex-col items-center">
            {/* Visual Kompas Sederhana */}
            <div className="w-48 h-48 rounded-full border-4 border-dashed border-blue-200 flex items-center justify-center mb-6">
               <div 
                className="text-6xl transition-transform duration-1000 ease-out"
                style={{ transform: `rotate(${qibla}deg)` }}
               >
                 ⬆️
               </div>
            </div>
            
            <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-blue-100">
                <p className="text-xs font-bold text-blue-600 uppercase mb-1">Derajat dari Utara</p>
                <p className="text-3xl font-black text-slate-800">{Math.round(qibla)}°</p>
            </div>
          </div>
        ) : (
          <p className="text-red-500">Izin lokasi ditolak. Aktifkan GPS untuk cek kiblat, bang.</p>
        )}
      </div>

      <p className="mt-8 text-xs text-slate-400 max-w-xs leading-relaxed">
        Hadapkan bagian atas HP kamu ke arah tanda panah untuk menentukan arah Ka'bah.
      </p>
    </main>
  );
}
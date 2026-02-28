'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import PrayerTimes from './PrayerTimes';

export default function Dashboard({ today }: { today: string }) {
  const [lastRead, setLastRead] = useState({ id: 1, name: 'Al-Fatihah', verse: 1 });
  // State untuk jam berjalan
  const [currentTime, setCurrentTime] = useState('');

  const loadLastRead = () => {
    try {
      const saved = localStorage.getItem('lastRead');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.name) {
          setLastRead({
            id: parsed.id || 1,
            name: parsed.name,
            verse: parsed.verse || 1
          });
        }
      }
    } catch (e) {
      console.error("Gagal load riwayat:", e);
    }
  };

  useEffect(() => {
    loadLastRead();

    // Logika Jam Berjalan
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('id-ID', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
      }));
    }, 1000);

    window.addEventListener('storage', loadLastRead);
    window.addEventListener('focus', loadLastRead);

    return () => {
      clearInterval(timer); // Bersihkan memory
      window.removeEventListener('storage', loadLastRead);
      window.removeEventListener('focus', loadLastRead);
    };
  }, []);

  return (
    <div className="px-6 mt-4 max-w-6xl mx-auto">
      {/* Welcome Section & Real-time Clock */}
      <div className="mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mb-1">{today}</p>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-none">Assalamu'alaikum, Bang!</h2>
        </div>
        
        {/* Jam Digital - Sekarang Terlihat di Mobile & Desktop */}
        <div className="flex items-center sm:text-right">
          <div className="bg-emerald-50/50 px-4 py-2 rounded-2xl border border-emerald-100/50 shadow-sm flex items-center gap-3 sm:flex-col sm:gap-0.5">
            <p className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Waktu</p>
            <p className="text-xl font-mono font-black text-emerald-900 tabular-nums">
              {currentTime || '--:--:--'}
            </p>
          </div>
        </div>
      </div>

      {/* Jadwal Sholat */}
      <section className="mb-12">
        <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-emerald-900/30 relative overflow-hidden border border-emerald-700/50">
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-200/80">Waktu Sholat Jakarta</span>
              </div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">WIB</div>
            </div>
            <PrayerTimes />
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-12">
        {/* Fitur Terakhir Baca */}
        <Link 
          href={`/surah/${lastRead.id}`} 
          className="p-4 bg-orange-50 rounded-[2rem] border border-orange-100 flex items-center gap-4 hover:bg-orange-100 transition-all active:scale-95 cursor-pointer shadow-sm group"
        >
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-xl border border-orange-100/50 group-hover:rotate-12 transition-transform">
            📖
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-black text-orange-600 uppercase tracking-tighter">Terakhir</p>
            <p className="text-sm font-bold text-slate-800 truncate leading-tight">
              {lastRead.name}
            </p>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5 italic">
              Ayat {lastRead.verse}
            </p>
          </div>
        </Link>

        {/* Tombol Kiblat */}
        <Link 
          href="/kiblat" 
          className="p-4 bg-blue-50 rounded-[2rem] border border-blue-100 flex items-center gap-4 hover:bg-blue-100 transition-all active:scale-95 cursor-pointer shadow-sm group"
        >
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-xl border border-blue-100/50 group-hover:scale-110 transition-transform">
            📍
          </div>
          <div>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-tighter">Kiblat</p>
            <p className="text-sm font-bold text-slate-800 leading-tight">Cek Arah</p>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5 italic">Ka'bah</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
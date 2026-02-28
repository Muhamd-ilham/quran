'use client';
import { useEffect, useState } from 'react';

export default function PrayerTimes() {
  const [times, setTimes] = useState<any>(null);

  useEffect(() => {
    fetch('https://api.aladhan.com/v1/timingsByCity?city=Jakarta&country=Indonesia&method=11')
      .then(res => res.json())
      .then(data => setTimes(data.data.timings))
      .catch(err => console.error(err));
  }, []);

  if (!times) return <div className="animate-pulse h-24 bg-emerald-900/20 rounded-3xl"></div>;

  const jadwal = [
    { name: 'Subuh', time: times.Fajr },
    { name: 'Dzuhur', time: times.Dhuhr },
    { name: 'Ashar', time: times.Asr },
    { name: 'Maghrib', time: times.Maghrib, isBuka: true },
    { name: 'Isya', time: times.Isha },
  ];

  return (
    <div className="w-full">
      {/* Container dengan Scroll Horizontal di Mobile */}
      <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar snap-x">
        {jadwal.map((j) => (
          <div 
            key={j.name} 
            className={`flex-none w-28 snap-center p-4 rounded-[2rem] border transition-all duration-300 ${
              j.isBuka 
              ? 'bg-gradient-to-b from-orange-400 to-orange-600 border-orange-300 shadow-xl shadow-orange-900/20 scale-105' 
              : 'bg-white/10 border-white/5 backdrop-blur-md'
            }`}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <span className={`text-[10px] font-black uppercase tracking-widest ${j.isBuka ? 'text-orange-100' : 'text-emerald-300'}`}>
                {j.name}
              </span>
              
              <span className={`text-xl font-black ${j.isBuka ? 'text-white' : 'text-white'}`}>
                {j.time}
              </span>

              {j.isBuka ? (
                <div className="bg-white/20 px-2 py-1 rounded-full">
                  <p className="text-[7px] font-black text-white whitespace-nowrap">BUKA PUASA</p>
                </div>
              ) : (
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full opacity-50"></div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Indikator swipe buat user mobile */}
      <p className="text-center text-[9px] text-emerald-300/50 mt-2 animate-pulse md:hidden">
        ← Geser untuk jadwal lainnya →
      </p>
    </div>
  );
}
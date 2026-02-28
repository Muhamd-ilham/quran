'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import LastReadTracker from '@/components/LastReadTracker';

async function getSurahDetail(id: string) {
  try {
    const res = await fetch(`https://quran-api-id.vercel.app/surah/${id}`);
    if (!res.ok) return null;
    const result = await res.json();
    return result.data;
  } catch (err) {
    return null;
  }
}

function superClean(data: any): string {
  if (!data) return "";
  if (typeof data === 'string') return data;
  if (typeof data === 'object') {
    const target = data.id || data.text || data.arab || data.transliteration || data.short || "";
    if (typeof target === 'object') return target.id || target.text || String(target);
    return String(target);
  }
  return String(data);
}

export default function SurahDetail() {
  const params = useParams();
  const id = params.id as string;
  const [surah, setSurah] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeVerse, setActiveVerse] = useState(1);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    setLoading(true);
    getSurahDetail(id).then((data) => {
      setSurah(data);
      setLoading(false);
    });
  }, [id]);

  // LOGIKA SENSOR TERBARU: Mencari elemen yang paling dominan di area baca (Top Viewport)
  const setObserver = useCallback(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      // Kita urutkan entri berdasarkan posisi vertikalnya di layar
      const visibleEntries = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visibleEntries.length > 0) {
        // Ambil entri yang paling mendekati batas atas area sensor (rootMargin)
        const currentTop = visibleEntries[0];
        const verseNum = parseInt(currentTop.target.getAttribute('data-verse') || '1');
        
        // Hanya update jika berbeda untuk menghemat render
        setActiveVerse(prev => prev !== verseNum ? verseNum : prev);
      }
    }, { 
      threshold: [0, 0.1, 0.2, 0.5], // Deteksi bertahap agar lebih mulus
      // Fokus sensor: Hanya area 10% dari atas sampai 60% tinggi layar
      rootMargin: "-10% 0px -60% 0px" 
    });

    document.querySelectorAll('.ayat-row').forEach((el) => observer.current?.observe(el));
  }, []);

  useEffect(() => {
    if (!loading && surah) setObserver();
    return () => observer.current?.disconnect();
  }, [loading, surah, setObserver]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7]">
      <div className="flex flex-col items-center gap-4">
        <div className="text-4xl animate-bounce">📖</div>
        <p className="text-[10px] font-black text-emerald-900 uppercase tracking-[0.4em]">Membuka Mushaf...</p>
      </div>
    </div>
  );

  if (!surah) return <div className="p-20 text-center font-bold">Gagal memuat surah.</div>;

  const namaSurah = superClean(surah.name);
  const daftarAyat = surah.ayahs || surah.verses || [];

  return (
    <main className="min-h-screen bg-[#fdfbf7] pb-20 selection:bg-emerald-100 font-sans">
      <LastReadTracker surah={surah} namaSurah={namaSurah} currentVerse={activeVerse} />

      {/* Modern Floating Header */}
      <nav className="sticky top-0 z-50 bg-[#fdfbf7]/80 backdrop-blur-xl border-b border-emerald-900/10 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center text-white font-black text-xs shadow-lg">
              {surah.number}
           </div>
           <div>
              <h2 className="font-bold text-slate-800 leading-none">{namaSurah}</h2>
              <div className="flex items-center gap-2 mt-1">
                 <span className="text-[9px] text-white bg-emerald-600 px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider animate-in fade-in">
                    Ayat {activeVerse}
                 </span>
                 <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                    Total {surah.numberOfAyahs}
                 </span>
              </div>
           </div>
        </div>
        <div className="text-right">
           <p className="font-arabic text-2xl text-emerald-900 leading-none">{surah.asma}</p>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-4 md:px-8 pt-10">
        
        {/* Frame Mushaf Signature */}
        <div className="relative mb-20 py-20 px-6 rounded-[3rem] border-[1px] border-emerald-900/10 bg-white shadow-2xl shadow-emerald-900/5 text-center overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-transparent via-emerald-800 to-transparent opacity-20"></div>
          
          <p className="text-emerald-800/40 font-black text-[10px] uppercase tracking-[0.6em] mb-6">Lajnah Pentashihan Mushaf</p>
          <h1 className="text-7xl md:text-8xl font-arabic text-emerald-950 mb-8 leading-relaxed">
            {surah.asma}
          </h1>
          
          <div className="inline-block px-10 py-3 rounded-full bg-emerald-50 border border-emerald-100">
             <h2 className="text-3xl font-black text-slate-900 tracking-tighter">{namaSurah}</h2>
          </div>
          
          <p className="text-slate-400 italic mt-8 text-sm font-light">
             {superClean(surah.translation)} • {surah.type}
          </p>
        </div>

        {/* Bismillah */}
        {surah.number !== 9 && (
          <div className="flex justify-center mb-20">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Bismillah_Calligraphy.svg/1024px-Bismillah_Calligraphy.svg.png" 
              alt="Bismillah" 
              className="h-20 md:h-28 grayscale opacity-70 contrast-125"
            />
          </div>
        )}

        {/* Ayat Flow */}
        <div className="space-y-2">
          {daftarAyat.map((ayat: any, index: number) => {
            const nomor = typeof ayat.number === 'object' ? (ayat.number.inSurah || index + 1) : ayat.number;

            return (
              <div 
                key={index} 
                data-verse={nomor}
                className="ayat-row relative py-14 px-8 rounded-3xl transition-all duration-700 hover:bg-white hover:shadow-xl hover:shadow-emerald-900/5 group"
              >
                {/* Verse ID Bar */}
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-6">
                    <div className="w-11 h-11 rotate-45 border-[3px] border-emerald-800/10 rounded-xl flex items-center justify-center bg-white group-hover:border-emerald-700 transition-colors shadow-sm">
                        <span className="-rotate-45 font-black text-emerald-950 text-xs">{nomor}</span>
                    </div>
                    {ayat.audio?.primary && (
                       <audio controls className="h-8 w-40 opacity-20 hover:opacity-100 transition-opacity filter grayscale">
                          <source src={ayat.audio.primary} type="audio/mpeg" />
                       </audio>
                    )}
                  </div>
                </div>

                {/* Arabic Text */}
                <div className="mb-14">
                  <p className="text-right text-5xl md:text-6xl lg:text-7xl leading-[6.5rem] md:leading-[8rem] lg:leading-[9rem] text-slate-900 font-arabic antialiased" dir="rtl">
                    {superClean(ayat.arab || ayat.ar || ayat.text)}
                  </p>
                </div>

                {/* Translation Section */}
                <div className="max-w-4xl border-l-[3px] border-emerald-900/5 pl-8 group-hover:border-emerald-700/30 transition-colors">
                  <p className="text-emerald-800/60 font-bold italic text-sm mb-4 leading-relaxed tracking-wide">
                    {superClean(ayat.tr || ayat.transliteration)}
                  </p>
                  <p className="text-xl md:text-2xl text-slate-800 leading-relaxed font-light">
                    {superClean(ayat.translation)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* End of Surah */}
        <div className="mt-40 pb-32 text-center">
           <div className="h-px w-32 bg-emerald-900/10 mx-auto mb-16"></div>
           <p className="font-arabic text-5xl text-emerald-950 opacity-10 mb-16">صدق الله العظيم</p>
           <Link href="/" className="inline-flex items-center gap-3 px-12 py-5 bg-emerald-950 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-black transition-all active:scale-95">
              <span>←</span> Beranda
           </Link>
        </div>
      </div>
    </main>
  );
}
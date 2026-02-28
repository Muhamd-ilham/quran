'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function SearchSurah({ surahs }: { surahs: any[] }) {
  const [search, setSearch] = useState('');

  const getNamaSurah = (s: any) => {
    if (typeof s.name === 'object') {
      return s.name.transliteration?.id || s.name.short || "";
    }
    return s.name || "";
  };

  const filteredSurahs = surahs.filter(s => {
    const nama = getNamaSurah(s).toLowerCase();
    const query = search.toLowerCase();
    return nama.includes(query) || s.number.toString().includes(query);
  });

  return (
    <div className="w-full">
      {/* Search Bar Minimalis */}
      <div className="relative mb-8 max-w-2xl mx-auto">
        <input 
          type="text"
          placeholder="Cari surah..."
          className="w-full py-4 pl-14 pr-6 rounded-[2rem] bg-slate-100/50 border-none focus:ring-2 focus:ring-emerald-500/20 outline-none text-slate-700 transition-all font-medium"
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-xl opacity-30">🔍</div>
      </div>

      {/* List Surah Memanjang ke Bawah */}
      <div className="flex flex-col">
        {filteredSurahs.map((surah, index) => {
           const namaTampil = getNamaSurah(surah);
           const artiTampil = typeof surah.translation === 'object' 
             ? surah.translation.id 
             : surah.translation;
           
           return (
            <Link href={`/surah/${surah.number}`} key={surah.number}>
              <div className={`flex items-center py-5 px-2 group cursor-pointer transition-all border-b border-slate-50 active:bg-slate-50 ${index === 0 ? 'border-t' : ''}`}>
                
                {/* Nomor Surah dengan Frame */}
                <div className="relative flex items-center justify-center mr-5 shrink-0">
                  <div className="w-11 h-11 border-2 border-slate-100 rounded-xl rotate-45 group-hover:border-emerald-500 group-hover:bg-emerald-50 transition-all duration-300"></div>
                  <span className="absolute font-black text-[11px] text-slate-400 group-hover:text-emerald-700">
                    {surah.number}
                  </span>
                </div>

                {/* Nama & Info Surah */}
                <div className="flex-1 min-w-0">
                  <h2 className="font-bold text-slate-800 text-lg group-hover:text-emerald-700 transition-colors">
                    {namaTampil}
                  </h2>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600/70 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {surah.type}
                    </span>
                    <span className="text-xs text-slate-400">
                      {artiTampil} • {surah.numberOfAyahs} Ayat
                    </span>
                  </div>
                </div>

                {/* Tulisan Arab Surah */}
                <div className="text-2xl font-arabic text-slate-400 group-hover:text-emerald-800 transition-colors ml-4 shrink-0">
                  {surah.asma}
                </div>

                {/* Panah Indikator (Mobile Style) */}
                <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                  <span className="text-emerald-500 text-xl">→</span>
                </div>
              </div>
            </Link>
           )
        })}
      </div>
      
      {filteredSurahs.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-400 italic">Surah "{search}" tidak ketemu, bang.</p>
        </div>
      )}
    </div>
  );
}
import Dashboard from '@/components/Dashboard';
import SearchSurah from '../components/SearchSurah';

// Fungsi Fetch Data Surah
async function getSurahs() {
  try {
    const res = await fetch('https://quran-api-id.vercel.app/surah', { 
      // Revalidate setiap 1 jam agar data tetap segar tapi hemat bandwidth
      next: { revalidate: 3600 } 
    });
    
    if (!res.ok) return [];
    
    const result = await res.json();
    // API ini biasanya membungkus data dalam properti 'data'
    return Array.isArray(result) ? result : (result.data || []);
  } catch (error) {
    console.error("Gagal ambil data surah:", error);
    return [];
  }
}

export default async function HomePage() {
  const dataSurah = await getSurahs();
  
  // Kita buat format tanggal di sini
  // Tips: Gunakan 'long' agar tampil: 28 Februari 2026
  const options: Intl.DateTimeFormatOptions = { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  };
  const today = new Intl.DateTimeFormat('id-ID', options).format(new Date());

  return (
    <main className="min-h-screen bg-white pb-20 selection:bg-emerald-100">
      {/* Navbar Minimalis */}
      <nav className="px-6 py-6 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-900/20">
            HQ
          </div>
          <h1 className="text-xl font-black text-slate-800 tracking-tighter">
            Hamz<span className="text-emerald-700">Quran.</span>
          </h1>
        </div>
        
        <button className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-200 hover:bg-white transition-colors">
          <span className="text-lg">🌙</span>
        </button>
      </nav>

      {/* Komponen Dashboard (Client Component) */}
      {/* Mengelola Lokasi, Jadwal Sholat, dan Last Read (localStorage) */}
      <Dashboard today={today} />

      <div className="px-6 max-w-6xl mx-auto mt-10">
        <div className="mb-8 flex items-end justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Daftar Surah</h3>
            <p className="text-xs text-slate-400 font-medium mt-1">Total {dataSurah.length} Surah dalam Al-Qur'an</p>
          </div>
          
          <div className="hidden md:block">
             <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest">
               Update Otomatis
             </span>
          </div>
        </div>

        {/* List Surah dengan fitur Search */}
        {dataSurah.length > 0 ? (
          <SearchSurah surahs={dataSurah} />
        ) : (
          <div className="py-32 text-center">
            <div className="inline-block animate-spin h-10 w-10 border-[3px] border-emerald-500 border-t-transparent rounded-full mb-6"></div>
            <p className="text-slate-400 font-medium animate-pulse italic">
              Sedang menyiapkan lembaran mushaf...
            </p>
          </div>
        )}
      </div>

      {/* Footer / Credit Simple */}
      <footer className="mt-20 text-center py-10 border-t border-slate-50">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">
          HamzQuran Project &bull; 2026
        </p>
      </footer>
    </main>
  );
}
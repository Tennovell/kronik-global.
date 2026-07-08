import React, { useState, useEffect } from 'react';

export default function App() {
  const [beritaList, setBeritaList] = useState(() => {
    const saved = localStorage.getItem('global_times_secure_data');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        judul: "FIFA Confirms Infrastructure Readiness for Upcoming Global Tournaments",
        kategori: "Football",
        sumber: "https://www.fifa.com",
        isi: "The international football governing body released an official technical report verifying that stadium infrastructures and logistics frameworks meet the highest standards of international readiness.",
        gambar: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop",
        tanggal: "07/07/2026"
      },
      {
        id: 2,
        judul: "World Health Organization Deploys Advanced Digital Health Architecture",
        kategori: "Health",
        sumber: "https://www.who.int",
        isi: "In a move to reinforce global health security, the WHO has announced a unified digital communication network designed to mitigate cross-border informational discrepancies during health emergencies.",
        gambar: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop",
        tanggal: "07/07/2026"
      }
    ];
  });

  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState('World');
  const [sumber, setSumber] = useState('');
  const [isi, setIsi] = useState('');
  const [gambar, setGambar] = useState('');
  
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    localStorage.setItem('global_times_secure_data', JSON.stringify(beritaList));
  }, [beritaList]);

  const handleAdminAccess = () => {
    const inputPin = prompt("Security Verification Required.\nEnter Admin Credentials:");
    if (btoa(inputPin) === "MjIwMw==") { 
      setIsAdminMode(true);
      alert("Akses Diterima. Ruang kerja redaksi diaktifkan.");
    } else {
      alert("Peringatan Keamanan: Kredensial tidak valid.");
    }
  };

  const handlePublish = (e) => {
    e.preventDefault();
    
    const cleanJudul = judul.replace(/<\/?[^>]+(>|$)/g, "");
    const cleanIsi = isi.replace(/<\/?[^>]+(>|$)/g, "");
    const urlLower = sumber.trim().toLowerCase();

    if (!cleanJudul || !cleanIsi || !urlLower) {
      return alert("Input error: Kolom Judul, Sumber, dan Isi wajib diisi.");
    }

    if (
      urlLower.includes('.id') || 
      urlLower.includes('indonesia') || 
      urlLower.includes('kompas') || 
      urlLower.includes('detik') || 
      urlLower.includes('tribun') ||
      urlLower.includes('liputan6')
    ) {
      return alert("Security Block: Sumber media lokal dilarang.");
    }

    const isSumberValid = 
      urlLower.includes('fifa.com') || urlLower.includes('fff.fr') || 
      urlLower.includes('cbf.com.br') || urlLower.includes('rfef.es') || 
      urlLower.includes('uefa.com') || urlLower.includes('olympics.com') || 
      urlLower.includes('thefa.com') || urlLower.includes('dfb.de') ||
      urlLower.includes('who.int') || urlLower.includes('un.org') || 
      urlLower.includes('unicef.org') || urlLower.includes('wto.org') || 
      urlLower.includes('imf.org') || urlLower.includes('worldbank.org') ||
      urlLower.includes('nasa.gov') || urlLower.includes('esa.int') || 
      urlLower.includes('ipcc.ch') || urlLower.includes('reuters.com') || 
      urlLower.includes('apnews.com') || urlLower.includes('afp.com') || 
      urlLower.includes('bbc.com');

    if (!isSumberValid) {
      return alert("Validation Failed: Domain tidak terdaftar di lembaga resmi.");
    }

    const beritaBaru = {
      id: Date.now(),
      judul: cleanJudul,
      kategori,
      sumber: urlLower,
      isi: cleanIsi,
      gambar: gambar, 
      tanggal: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    };

    setBeritaList([beritaBaru, ...beritaList]);
    
    setJudul('');
    setSumber('');
    setIsi('');
    setGambar(''); 
    setIsAdminMode(false);
    alert("Berita berhasil disiarkan.");
  };

  const filteredBerita = beritaList.filter(b => {
    const matchQuery = b.judul.toLowerCase().includes(searchQuery.toLowerCase()) || b.isi.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTab = activeTab === 'All' || b.kategori === activeTab;
    return matchQuery && matchTab;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-sans">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-20 flex flex-col justify-center">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <span className="w-2.5 h-6 bg-slate-900 rounded-sm"></span>
              <h1 className="text-xl font-black tracking-tight uppercase text-slate-900">
                KRONIK <span className="text-indigo-600 font-light">GLOBAL</span>
              </h1>
            </div>
            <div className="flex items-center space-x-4 text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              <span>Secure Network</span>
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            </div>
          </div>
        </div>
      </header>

      {/* FILTER & SEARCH */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-1 overflow-x-auto pb-2 md:pb-0">
            {['All', 'Football', 'Health', 'Space', 'World'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                  activeTab === tab 
                    ? 'bg-slate-900 text-white' 
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {tab === 'Football' ? 'Sepak Bola' : tab === 'Health' ? 'Kesehatan' : tab === 'Space' ? 'Ruang Angkasa' : tab === 'World' ? 'Dunia' : 'Semua'}
              </button>
            ))}
          </div>

          <div className="relative">
            <input 
              type="text"
              placeholder="Cari informasi intelijen..."
              className="w-full md:w-64 pl-4 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        
        {isAdminMode && (
          <div className="mb-12 bg-white border-2 border-slate-900 p-6 rounded-xl shadow-xl max-w-xl mx-auto">
            <div className="flex justify-between items-center mb-6 border-b pb-3">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
                🔒 Secure Console Panel
              </h3>
              <button onClick={() => setIsAdminMode(false)} className="text-[10px] uppercase font-bold bg-slate-100 px-2.5 py-1 rounded-md">
                Lock Terminal
              </button>
            </div>
            <form onSubmit={handlePublish} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-slate-500 mb-1">Article Title</label>
                <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg" value={judul} onChange={(e) => setJudul(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-500 mb-1">Classification</label>
                  <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg" value={kategori} onChange={(e) => setKategori(e.target.value)}>
                    <option value="World">World</option>
                    <option value="Football">Football</option>
                    <option value="Health">Health</option>
                    <option value="Space">Space</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase tracking-wider text-slate-500 mb-1">Official Resource URL</label>
                  <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg" value={sumber} onChange={(e) => setSumber(e.target.value)} />
                </div>
              </div>
              
              {/* FITUR UNGGAH LANGSUNG DARI GALERI */}
              <div>
                <label className="block font-bold uppercase tracking-wider text-slate-500 mb-1">Upload Gambar dari Galeri</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs" 
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setGambar(reader.result);
                      };
                      reader.readAsDataURL(file);
                    }
                  }} 
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-slate-500 mb-1">Editorial Content</label>
                <textarea rows="6" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg" value={isi} onChange={(e) => setIsi(e.target.value)}></textarea>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg uppercase tracking-widest">
                Authorize Publication
              </button>
            </form>
          </div>
        )}

        {/* ARTICLES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBerita.map((berita) => (
            <article key={berita.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:shadow-xl transition-all">
              
              {berita.gambar && (
                <div className="w-full h-48 overflow-hidden border-b border-slate-100 bg-slate-100">
                  <img src={berita.gambar} alt={berita.judul} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">
                    {berita.kategori === 'Football' ? 'Sepak Bola' : berita.kategori === 'Health' ? 'Kesehatan' : berita.kategori === 'Space' ? 'Ruang Angkasa' : 'Dunia'}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">{berita.tanggal}</span>
                </div>
                <h2 className="text-base font-extrabold text-slate-900 leading-snug tracking-tight mb-3">
                  {berita.judul}
                </h2>
                <p className="text-slate-600 text-xs leading-relaxed mb-6 flex-1 whitespace-pre-line">
                  {berita.isi}
                </p>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-emerald-600">✓ Dokumen Sumber Terverifikasi Intel</span>
                  <a href={berita.sumber} target="_blank" rel="noopener noreferrer" className="font-black text-slate-800 hover:text-indigo-600 uppercase tracking-wider">
                    Source ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="mt-24 border-t border-slate-200 bg-white py-8 px-6 text-[11px] font-medium text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 THE GLOBAL CHRONICLE REPORTING DEP. INC.</p>
          <button onClick={handleAdminAccess} className="text-slate-200 hover:text-slate-400 text-[9px]">
            SYSTEM-NODE-E2EE: SECURE_ROOT
          </button>
        </div>
      </footer>

    </div>
  );
}

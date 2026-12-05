import { useEffect, useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Newspaper } from 'lucide-react';
import { api } from '../lib/api';
import NewsCard from '../components/NewsCard';

export default function NewsListPage() {
  const [posts, setPosts] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getPublicPosts({ search, page, limit: 10 })
      .then((res) => {
        setPosts(res.data || []);
        setPagination(res.pagination || { page: 1, totalPages: 1, total: 0 });
      })
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [search, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput);
  };

  const totalPages = Math.max(1, pagination.totalPages || 1);

  return (
    <div className="bg-dongkelan-bg">
      {/* Hero + Search Bar Pill Hijau Tua persis desain Figma */}
      <section className="relative h-[300px] sm:h-[380px] flex flex-col items-center justify-center text-white text-center overflow-hidden">
        <img
          src="/images/hero-sawah.png"
          alt="Berita Padukuhan Dongkelan"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/30" />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-4 pt-12">
          <h1 className="text-xl sm:text-4xl font-bold tracking-tight text-shadow-hero">
            Sugeng Rawuh di Padukuhan Dongkelan
          </h1>
          <p className="mt-1.5 text-[11px] sm:text-sm font-bold text-white text-shadow-hero">
            Mengenal lebih dekat lingkungan, potensi, budaya, dan kehidupan masyarakat Padukuhan
            Dongkelan
          </p>

          <form onSubmit={handleSearchSubmit} className="mt-5 max-w-md mx-auto relative">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-white/90 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search..."
              className="w-full pl-11 pr-20 py-2.5 sm:py-3 rounded-full bg-dongkelan-green text-white placeholder-white/75 focus:outline-none focus:ring-2 focus:ring-dongkelan-cream shadow-lg text-xs sm:text-sm"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-xs transition"
            >
              Cari
            </button>
          </form>

          {/* Indikator 3 titik persis desain Figma */}
          <div className="flex items-center justify-center gap-1.5 mt-4">
            <span className="w-2 h-2 rounded-full bg-white shadow" />
            <span className="w-2 h-2 rounded-full bg-white/60 shadow" />
            <span className="w-2 h-2 rounded-full bg-white/60 shadow" />
          </div>
        </div>
      </section>

      {/* Grid Berita 2 kolom di mobile, 3-4 di desktop */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {search && (
          <div className="mb-5 flex items-center justify-between bg-white px-4 py-2.5 rounded-xl border border-dongkelan-green/15 text-xs sm:text-sm">
            <span>
              Hasil pencarian <strong>&ldquo;{search}&rdquo;</strong> ({pagination.total} berita)
            </span>
            <button
              type="button"
              onClick={() => {
                setSearchInput('');
                setSearch('');
                setPage(1);
              }}
              className="text-dongkelan-green font-bold hover:underline"
            >
              Reset
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-56 rounded-[15px] bg-emerald-900/10 animate-pulse" />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white/80 rounded-2xl p-10 text-center border border-dongkelan-green/10">
            <Newspaper className="w-10 h-10 text-dongkelan-green/40 mx-auto mb-2" />
            <p className="font-bold text-sm text-dongkelan-green">Tidak ada berita ditemukan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
            {posts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {/* Pagination persis Figma ("Halaman 1 dari 5" kiri, "< 1 2 3 >" kanan) */}
        {!loading && pagination.total > 0 && (
          <div className="mt-8 flex items-center justify-between text-xs sm:text-sm text-dongkelan-green font-medium">
            <p>
              Halaman {page} dari {totalPages}
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-md hover:bg-dongkelan-green/10 disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-7 h-7 rounded-md font-bold text-xs transition ${
                    num === page
                      ? 'bg-dongkelan-green text-white'
                      : 'text-dongkelan-green hover:bg-dongkelan-green/10'
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-md hover:bg-dongkelan-green/10 disabled:opacity-30"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

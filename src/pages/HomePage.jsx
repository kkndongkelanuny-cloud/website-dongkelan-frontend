import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import { api } from '../lib/api';
import NewsCard from '../components/NewsCard';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getPublicPosts({ page: 1, limit: 4 })
      .then((res) => setPosts(res.data || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-dongkelan-bg">
      {/* 1. Hero Section persis desain Figma (foto sawah asli + navbar transparan di atasnya) */}
      <section className="relative h-[320px] sm:h-[440px] flex items-center justify-center text-center text-white overflow-hidden">
        <img
          src="/images/hero-sawah.png"
          alt="Sugeng Rawuh di Padukuhan Dongkelan"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/15 to-black/25" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 pt-10">
          <h1 className="text-xl sm:text-4xl font-bold tracking-tight text-shadow-hero">
            Sugeng Rawuh di Padukuhan Dongkelan
          </h1>
          <p className="mt-2 text-[11px] sm:text-base font-bold text-white text-shadow-hero max-w-2xl mx-auto leading-snug">
            Mengenal lebih dekat lingkungan, potensi, budaya, dan kehidupan masyarakat Padukuhan
            Dongkelan
          </p>
        </div>
      </section>

      {/* 2. Mengenal Padukuhan Dongkelan (langsung di atas #EBF6EE, 2 kolom persis Figma) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-6">
          <h2 className="text-xl sm:text-3xl font-extrabold text-dongkelan-green text-shadow-heading">
            Mengenal Padukuhan Dongkelan
          </h2>
          <p className="text-xs sm:text-sm font-medium text-dongkelan-green mt-1">
            Informasi singkat mengenai wilayah dan Kehidupan Masyarakat
          </p>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-8 items-center">
          <div className="col-span-7 sm:col-span-7 space-y-3">
            <h3 className="text-base sm:text-2xl font-bold text-dongkelan-green">
              Tentang Dongkelan
            </h3>
            <p className="text-xs sm:text-sm font-medium text-dongkelan-green leading-relaxed">
              Padukuhan Dongkelan merupakan salah satu wilayah yang memiliki kehidupan masyarakat,
              budaya, dan potensi lokal yang menjadi bagian dari identitas wilayah.
            </p>
            <div className="pt-2">
              <Link
                to="/profil/sejarah"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-dongkelan-green text-white text-xs sm:text-sm font-medium hover:bg-dongkelan-green-hover transition shadow"
              >
                <span>Selengkapnya</span>
                <span className="font-black text-sm leading-none">&rarr;</span>
              </Link>
            </div>
          </div>

          <div className="col-span-5 sm:col-span-5">
            <img
              src="/images/tentang-dongkelan.png"
              alt="Kehidupan Masyarakat Padukuhan Dongkelan"
              className="w-full h-44 sm:h-72 object-cover rounded-[10px] shadow-md"
            />
          </div>
        </div>
      </section>

      {/* 3. Peta Padukuhan Dongkelan (Latar kuning krem transparan persis Figma) */}
      <section className="bg-[#FEF3C7]/60 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-right mb-5">
            <h2 className="text-xl sm:text-3xl font-extrabold text-dongkelan-green text-shadow-heading">
              Peta Padukuhan Dongkelan
            </h2>
            <p className="text-xs sm:text-sm font-medium text-dongkelan-green mt-1">
              Jelajahi Padukuhan Dongkelan dengan <em className="italic">Interest Point</em>{' '}
              Padukuhan Dongkelan
            </p>
          </div>

          <div className="rounded-[10px] overflow-hidden shadow-md bg-[#3E5648]">
            <iframe
              title="Peta Padukuhan Dongkelan, Sidorejo, Godean, Sleman"
              src="https://www.google.com/maps?q=Dongkelan,+Sidorejo,+Godean,+Sleman,+Yogyakarta&output=embed"
              className="w-full h-[220px] sm:h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className="mt-4 text-xs sm:text-sm font-medium text-dongkelan-green leading-relaxed">
            Temukan lokasi Padukuhan Dongkelan melalui peta digital untuk memudahkan masyarakat
            maupun pengunjung mengetahui letak dan akses menuju wilayah padukuhan.
          </p>
        </div>
      </section>

      {/* 4. Berita dan Kegiatan Padukuhan (Grid 2 kolom kartu overlap persis Figma) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-4">
        <div className="mb-6">
          <h2 className="text-xl sm:text-3xl font-extrabold text-dongkelan-green text-shadow-heading">
            Berita dan Kegiatan Padukuhan
          </h2>
          <p className="text-xs sm:text-sm font-medium text-dongkelan-green mt-1">
            Ikuti berbagai informasi terbaru, kegiatan masyarakat, serta momen kebersamaan yang
            menjadi bagian dari kehidupan Padukuhan Dongkelan.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="h-56 rounded-[15px] bg-emerald-900/10 animate-pulse" />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white/80 rounded-2xl p-8 text-center border border-dongkelan-green/10 shadow-sm">
            <Newspaper className="w-9 h-9 text-dongkelan-green/40 mx-auto mb-2" />
            <p className="font-bold text-sm text-dongkelan-green">
              Belum ada berita yang dipublikasikan.
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Login melalui{' '}
              <Link to="/login" className="text-dongkelan-green font-bold underline">
                Halaman Admin
              </Link>{' '}
              untuk menambahkan berita pertama.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            {posts.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        )}

        <div className="mt-7 text-center">
          <Link
            to="/berita"
            className="inline-flex items-center gap-2 px-5 py-1.5 sm:py-2 rounded-full bg-dongkelan-green text-white text-xs sm:text-sm font-medium hover:bg-dongkelan-green-hover transition shadow"
          >
            <span>Selengkapnya</span>
            <span className="font-black text-sm leading-none">&rarr;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

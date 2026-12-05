import { Link } from 'react-router-dom';
import { Building2, History, Sparkles, Users, ArrowLeft } from 'lucide-react';

const CONTENT_MAP = {
  sejarah: {
    title: 'Sejarah Padukuhan Dongkelan',
    subtitle: 'Profil Padukuhan',
    icon: History,
    paragraphs: [
      'Padukuhan Dongkelan merupakan salah satu padukuhan yang berada di wilayah Kalurahan Sidorejo, Kapanewon Godean, Kabupaten Sleman, Daerah Istimewa Yogyakarta.',
      'Sejak dahulu, masyarakat Padukuhan Dongkelan dikenal menjunjung tinggi nilai gotong royong, kerukunan bertetangga, serta pelestarian budaya lokal yang diwariskan lintas generasi.',
      'Konten sejarah lengkap dapat terus dilengkapi bersama tokoh masyarakat dan perangkat Padukuhan Dongkelan.',
    ],
  },
  bangunan: {
    title: 'Bangunan & Fasilitas Umum',
    subtitle: 'Profil Padukuhan',
    icon: Building2,
    items: [
      {
        name: 'Masjid Prawirosetiko',
        desc: 'Salah satu pusat kegiatan ibadah, pengajian, dan pembinaan keagamaan masyarakat Padukuhan Dongkelan.',
      },
      {
        name: 'Masjid Al-Furqon',
        desc: 'Tempat ibadah dan kegiatan sosial kemasyarakatan warga sekitar Padukuhan Dongkelan.',
      },
      {
        name: 'Balai / Sekretariat Padukuhan',
        desc: 'Pusat musyawarah warga, pertemuan RT/RW, kegiatan posyandu, serta pelaksanaan program masyarakat.',
      },
    ],
  },
  potensi: {
    title: 'Potensi dan Keunggulan Wilayah',
    subtitle: 'Profil Padukuhan',
    icon: Sparkles,
    paragraphs: [
      'Padukuhan Dongkelan memiliki potensi pertanian lahan subur khas wilayah Godean, peternakan rakyat, serta berbagai usaha mikro kecil dan menengah (UMKM) warga.',
      'Selain potensi ekonomi, kekuatan sosial masyarakat melalui kegiatan senam sehat, kerja bakti, dan partisipasi pemuda menjadi modal utama kemajuan padukuhan.',
    ],
  },
  lpm: {
    title: 'Lembaga Pemberdayaan Masyarakat (LPM)',
    subtitle: 'Organisasi Padukuhan',
    icon: Users,
    paragraphs: [
      'Lembaga Pemberdayaan Masyarakat (LPM) Padukuhan Dongkelan berperan sebagai mitra perangkat padukuhan dalam merencanakan, menggerakkan, dan mengawal pembangunan berbasis partisipasi warga.',
      'Kegiatan meliputi musyawarah pembangunan wilayah, gotong royong infrastruktur lingkungan, serta pemberdayaan sosial ekonomi masyarakat.',
    ],
  },
  'karang-taruna': {
    title: 'Karang Taruna Padukuhan Dongkelan',
    subtitle: 'Organisasi Padukuhan',
    icon: Users,
    paragraphs: [
      'Karang Taruna merupakan wadah pengembangan generasi muda Padukuhan Dongkelan dalam bidang sosial, kepemudaan, olahraga, seni budaya, serta kegiatan kemasyarakatan.',
      'Pemuda Karang Taruna aktif berkolaborasi dalam peringatan hari besar, kegiatan sosial warga, hingga digitalisasi informasi padukuhan bersama KKN UNY.',
    ],
  },
};

export default function ProfilePage({ pageKey }) {
  const data = CONTENT_MAP[pageKey] || CONTENT_MAP.sejarah;
  const Icon = data.icon;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-dongkelan-green hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Beranda
      </Link>

      <div className="bg-dongkelan-green text-white rounded-3xl p-7 sm:p-10 shadow-md mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dongkelan-cream/20 text-dongkelan-cream text-xs font-semibold mb-3">
          <Icon className="w-3.5 h-3.5" />
          {data.subtitle}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{data.title}</h1>
      </div>

      {data.paragraphs && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
          {data.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      )}

      {data.items && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {data.items.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-900/10"
            >
              <h2 className="font-bold text-lg text-dongkelan-green">{item.name}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

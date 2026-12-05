import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';
import { formatDateID } from '../lib/api';

export default function NewsCard({ post }) {
  const imgSrc = post.thumbnail?.url || '/images/berita-senam.png';

  return (
    <article className="flex flex-col group">
      {/* Foto atas membulat persis desain Figma */}
      <Link
        to={`/berita/${post.slug}`}
        className="block relative h-36 sm:h-48 rounded-[15px] overflow-hidden bg-emerald-950/30 shadow-sm"
      >
        <img
          src={imgSrc}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
        />
      </Link>

      {/* Kotak hijau tua #0B3B21 overlap naik menutupi bagian bawah foto persis Figma */}
      <div className="relative z-10 -mt-7 bg-dongkelan-green text-white rounded-[15px] p-3 sm:p-4 shadow-md flex-1 flex flex-col">
        <Link to={`/berita/${post.slug}`}>
          <h3 className="font-extrabold text-xs sm:text-sm leading-snug line-clamp-2 group-hover:text-dongkelan-cream transition">
            {post.title}
          </h3>
        </Link>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] sm:text-[11px] text-white/90 mt-2 font-medium">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3 h-3 shrink-0" />
            {formatDateID(post.published_at || post.created_at)}
          </span>
          <span className="inline-flex items-center gap-1">
            <User className="w-3 h-3 shrink-0" />
            {post.author?.name || 'Administrator'}
          </span>
        </div>

        <p className="text-[10px] sm:text-xs text-white/90 mt-2 leading-relaxed line-clamp-4 flex-1">
          {post.excerpt}{' '}
          <Link
            to={`/berita/${post.slug}`}
            className="text-dongkelan-link font-semibold hover:underline whitespace-nowrap"
          >
            Read More
          </Link>
        </p>
      </div>
    </article>
  );
}

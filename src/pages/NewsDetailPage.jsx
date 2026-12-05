import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { api, formatDateID } from '../lib/api';

export default function NewsDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .getPublicPostBySlug(slug)
      .then((res) => setPost(res.data))
      .catch((err) => setError(err.message || 'Berita tidak ditemukan.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-4">
        <div className="h-8 w-2/3 bg-slate-200 rounded animate-pulse" />
        <div className="h-72 bg-slate-200 rounded-2xl animate-pulse" />
        <div className="h-4 bg-slate-200 rounded animate-pulse" />
        <div className="h-4 w-5/6 bg-slate-200 rounded animate-pulse" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-dongkelan-green mb-2">Berita Tidak Ditemukan</h1>
        <p className="text-slate-600 mb-6">{error}</p>
        <Link
          to="/berita"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dongkelan-green text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Daftar Berita
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link
        to="/berita"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-dongkelan-green hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Berita
      </Link>

      <h1 className="text-2xl sm:text-4xl font-extrabold text-dongkelan-green leading-tight">
        {post.title}
      </h1>

      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 mt-4 pb-6 border-b border-slate-200">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-dongkelan-green" />
          {formatDateID(post.published_at || post.created_at)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <User className="w-4 h-4 text-dongkelan-green" />
          {post.author?.name || 'Administrator'}
        </span>
      </div>

      {post.thumbnail?.url && (
        <div className="my-6 rounded-2xl overflow-hidden shadow-md bg-slate-100">
          <img
            src={post.thumbnail.url}
            alt={post.title}
            className="w-full max-h-[460px] object-cover"
          />
        </div>
      )}

      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
        {post.content}
      </div>
    </article>
  );
}

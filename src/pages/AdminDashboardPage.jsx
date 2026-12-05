import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Search,
  Upload,
  Eye,
  X,
  FileText,
  CheckCircle2,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { api, formatDateID } from '../lib/api';
import { useAuth } from '../context/AuthContext';

const EMPTY_FORM = {
  title: '',
  excerpt: '',
  content: '',
  status: 'PUBLISHED',
  thumbnail_id: null,
  thumbnail_url: '',
};

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  // Modal Tambah / Edit
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getAdminPosts({ status: statusFilter, search, page: 1, limit: 50 });
      setPosts(res.data || []);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const showToast = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: '', text: '' }), 4500);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = async (id) => {
    try {
      const res = await api.getAdminPostById(id);
      const p = res.data;
      setEditingId(p.id);
      setForm({
        title: p.title,
        excerpt: p.excerpt || '',
        content: p.content || '',
        status: p.status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT',
        thumbnail_id: p.thumbnail?.id || null,
        thumbnail_url: p.thumbnail?.url || '',
      });
      setModalOpen(true);
    } catch (err) {
      showToast('error', err.message || 'Gagal mengambil detail berita.');
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploadImage(file);
      setForm((prev) => ({
        ...prev,
        thumbnail_id: res.data.id,
        thumbnail_url: res.data.url,
      }));
      showToast('success', 'Gambar thumbnail berhasil diunggah.');
    } catch (err) {
      showToast('error', err.message || 'Gagal mengunggah gambar.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        excerpt: form.excerpt.trim() ? form.excerpt.trim() : null,
        content: form.content,
        status: form.status,
        thumbnail_id: form.thumbnail_id,
      };

      if (editingId) {
        await api.updatePost(editingId, payload);
        showToast('success', 'Berita berhasil diperbarui.');
      } else {
        await api.createPost(payload);
        showToast('success', 'Berita baru berhasil disimpan.');
      }

      setModalOpen(false);
      loadPosts();
    } catch (err) {
      showToast('error', err.message || 'Gagal menyimpan berita.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (post) => {
    if (!window.confirm(`Yakin ingin menghapus berita "${post.title}"?`)) return;
    try {
      await api.deletePost(post.id);
      showToast('success', 'Berita berhasil dihapus.');
      loadPosts();
    } catch (err) {
      showToast('error', err.message || 'Gagal menghapus berita.');
    }
  };

  const handleToggleStatus = async (post) => {
    const nextStatus = post.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try {
      await api.updatePost(post.id, { status: nextStatus });
      showToast(
        'success',
        nextStatus === 'PUBLISHED' ? 'Berita dipublikasikan ke halaman publik.' : 'Berita dikembalikan ke Draft.'
      );
      loadPosts();
    } catch (err) {
      showToast('error', err.message || 'Gagal mengubah status berita.');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const publishedCount = posts.filter((p) => p.status === 'PUBLISHED').length;
  const draftCount = posts.filter((p) => p.status === 'DRAFT').length;

  return (
    <div className="min-h-screen bg-dongkelan-cream-soft">
      {/* Header Admin */}
      <div className="bg-dongkelan-green text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-dongkelan-cream font-semibold">
              CMS Padukuhan Dongkelan
            </p>
            <h1 className="text-2xl font-extrabold mt-0.5">Kelola Berita & Informasi</h1>
            <p className="text-xs sm:text-sm text-emerald-200 mt-1">
              Login sebagai <strong>{user?.name}</strong> ({user?.role})
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold transition"
            >
              <ExternalLink className="w-4 h-4" />
              Lihat Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-600/90 hover:bg-red-600 text-xs sm:text-sm font-semibold transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Toast Feedback */}
        {feedback.text && (
          <div
            className={`mb-6 p-4 rounded-xl text-sm font-medium border ${
              feedback.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Kartu Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-emerald-900/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-dongkelan-green/10 text-dongkelan-green flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Total Berita</p>
              <p className="text-2xl font-extrabold text-dongkelan-green">{posts.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-emerald-900/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Dipublikasikan</p>
              <p className="text-2xl font-extrabold text-emerald-700">{publishedCount}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-emerald-900/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Draft</p>
              <p className="text-2xl font-extrabold text-amber-700">{draftCount}</p>
            </div>
          </div>
        </div>

        {/* Toolbar Aksi */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-emerald-900/10 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari judul berita..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-dongkelan-green"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-dongkelan-green"
            >
              <option value="">Semua Status</option>
              <option value="PUBLISHED">Dipublikasikan</option>
              <option value="DRAFT">Draft</option>
            </select>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-dongkelan-green text-white font-semibold text-sm hover:bg-dongkelan-green-hover transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Tulis Berita Baru
          </button>
        </div>

        {/* Daftar Berita */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded-2xl bg-slate-200 animate-pulse" />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <p className="font-semibold text-slate-700">Belum ada berita.</p>
            <p className="text-sm text-slate-500 mt-1">
              Klik tombol <strong>Tulis Berita Baru</strong> untuk mulai mempublikasikan informasi
              Padukuhan Dongkelan.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-900/10 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="w-full sm:w-28 h-36 sm:h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  {post.thumbnail?.url ? (
                    <img
                      src={post.thumbnail.url}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                      Tanpa Foto
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        post.status === 'PUBLISHED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {post.status}
                    </span>
                    <span className="text-xs text-slate-500">
                      {formatDateID(post.published_at || post.created_at)}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 truncate">{post.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{post.excerpt}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {post.status === 'PUBLISHED' && (
                    <Link
                      to={`/berita/${post.slug}`}
                      target="_blank"
                      title="Lihat di halaman publik"
                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(post)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {post.status === 'PUBLISHED' ? 'Jadikan Draft' : 'Publikasikan'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditModal(post.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-dongkelan-green/10 text-dongkelan-green text-xs font-semibold hover:bg-dongkelan-green/20"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(post)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Tambah / Edit Berita */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl my-8 overflow-hidden">
            <div className="bg-dongkelan-green text-white px-6 py-4 flex items-center justify-between">
              <h2 className="font-bold text-lg">
                {editingId ? 'Edit Berita' : 'Tulis Berita Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Judul Berita *
                </label>
                <input
                  type="text"
                  required
                  minLength={3}
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="Contoh: Senam Sehat Bersama Masyarakat Sidorejo"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-dongkelan-green"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Foto Thumbnail (JPG/PNG/WebP, maks 5 MB)
                </label>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {form.thumbnail_url && (
                    <div className="relative w-32 h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                      <img
                        src={form.thumbnail_url}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((f) => ({ ...f, thumbnail_id: null, thumbnail_url: '' }))
                        }
                        className="absolute top-1 right-1 p-1 rounded-full bg-black/60 text-white hover:bg-red-600"
                        title="Hapus thumbnail"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-dongkelan-green/50 bg-dongkelan-bg text-dongkelan-green text-sm font-semibold cursor-pointer hover:bg-dongkelan-cream/50 transition">
                    <Upload className="w-4 h-4" />
                    {uploading ? 'Mengunggah...' : 'Pilih Gambar'}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Ringkasan Singkat (opsional)
                </label>
                <input
                  type="text"
                  value={form.excerpt}
                  onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
                  placeholder="Kosongkan untuk dibuat otomatis dari isi berita"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-dongkelan-green"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Isi Berita *
                </label>
                <textarea
                  required
                  minLength={10}
                  rows={7}
                  value={form.content}
                  onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                  placeholder="Tulis isi lengkap berita atau kegiatan Padukuhan Dongkelan..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-dongkelan-green leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Status Publikasi
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-dongkelan-green"
                >
                  <option value="PUBLISHED">PUBLISHED (Langsung Tampil di Website)</option>
                  <option value="DRAFT">DRAFT (Simpan Sementara di Admin)</option>
                </select>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="px-6 py-2.5 rounded-xl bg-dongkelan-green text-white text-sm font-bold hover:bg-dongkelan-green-hover transition disabled:opacity-60"
                >
                  {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Berita'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

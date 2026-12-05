import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, KeyRound, RefreshCw, User } from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

export default function LoginPage() {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaSvg, setCaptchaSvg] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadCaptcha = useCallback(async () => {
    try {
      const res = await api.getCaptcha();
      setCaptchaSvg(res.data?.svg || '');
      setCaptcha('');
    } catch {
      setError('Gagal memuat captcha. Pastikan server backend sedang berjalan.');
    }
  }, []);

  useEffect(() => {
    if (user) {
      navigate('/admin', { replace: true });
      return;
    }
    loadCaptcha();
  }, [user, navigate, loadCaptcha]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await api.login({ username, password, captcha });
      setUser(res.data);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Login gagal. Periksa kembali data Anda.');
      loadCaptcha();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-dongkelan-cream-login">
      {/* Hero Login persis Figma (Logo di kiri atas + judul di tengah sawah) */}
      <div className="relative h-56 sm:h-64 flex items-center justify-center text-white text-center overflow-hidden">
        <img
          src="/images/hero-sawah.png"
          alt="Padukuhan Dongkelan"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />

        <Link to="/" className="absolute top-3.5 left-3.5 z-20">
          <img
            src="/images/logo-uny.png"
            alt="Logo"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover shadow"
          />
        </Link>

        <h1 className="relative z-10 text-xl sm:text-3xl font-bold text-shadow-hero px-4">
          Sugeng Rawuh di Padukuhan Dongkelan
        </h1>
      </div>

      {/* Form Login Admin persis Figma */}
      <main className="flex-1 max-w-md w-full mx-auto px-5 py-9">
        <h2 className="text-xl sm:text-2xl font-extrabold text-center text-dongkelan-green text-shadow-heading mb-7">
          Login Admin
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm text-center">
              {error}
            </div>
          )}

          {/* Username */}
          <div className="relative">
            <User className="w-5 h-5 text-dongkelan-green absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              autoComplete="username"
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white shadow-md text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-dongkelan-green text-sm"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <KeyRound className="w-5 h-5 text-dongkelan-green absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              autoComplete="current-password"
              className="w-full pl-12 pr-12 py-3 rounded-full bg-white shadow-md text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-dongkelan-green text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-dongkelan-green/80 hover:text-dongkelan-green"
              aria-label="Tampilkan password"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Captcha Box menyatu dengan tombol refresh abu-abu persis Figma */}
          <div className="flex items-stretch justify-center pt-1">
            <div className="inline-flex items-stretch rounded-lg overflow-hidden shadow-md bg-white border border-slate-200">
              <div
                className="px-2 py-1 min-w-[165px] min-h-[52px] flex items-center justify-center bg-white"
                dangerouslySetInnerHTML={{ __html: captchaSvg }}
              />
              <button
                type="button"
                onClick={loadCaptcha}
                title="Muat ulang captcha"
                className="px-3.5 bg-[#636B73] text-white hover:bg-slate-700 transition flex items-center justify-center"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Captcha Input */}
          <input
            type="text"
            required
            value={captcha}
            onChange={(e) => setCaptcha(e.target.value)}
            placeholder="Captcha"
            autoComplete="off"
            className="w-full px-5 py-3 rounded-full bg-white shadow-md text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-dongkelan-green text-sm"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-full bg-dongkelan-green text-white font-bold text-sm hover:bg-dongkelan-green-hover transition shadow-md disabled:opacity-60"
          >
            {submitting ? 'Memproses...' : 'Login'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link to="/" className="text-xs font-medium text-dongkelan-green hover:underline">
            Kembali ke Beranda
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

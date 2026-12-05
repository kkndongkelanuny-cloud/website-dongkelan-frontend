import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Di Beranda & Berita, navbar mengambang transparan di atas foto Hero persis seperti Figma
  const isHeroOverlay = location.pathname === '/' || location.pathname === '/berita';

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header
      className={
        isHeroOverlay
          ? 'absolute top-0 left-0 right-0 z-40 text-white'
          : 'sticky top-0 z-40 bg-dongkelan-green text-white shadow-sm'
      }
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Logo Bulat Asli Figma */}
        <Link to="/" onClick={closeAll} className="shrink-0 flex items-center gap-2">
          <img
            src="/images/logo-uny.png"
            alt="Logo Padukuhan Dongkelan"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover shadow"
          />
        </Link>

        {/* Nav Links (Tampil sejajar persis Figma di sm/md+) */}
        <nav className="hidden sm:flex items-center gap-4 md:gap-7 text-xs md:text-sm font-bold">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${isHeroOverlay ? 'text-shadow-hero' : ''} pb-1 transition ${
                isActive
                  ? 'text-white border-b-2 border-white'
                  : 'text-white/95 hover:text-dongkelan-cream'
              }`
            }
          >
            Beranda
          </NavLink>

          {/* Dropdown Profil Padukuhan */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('profil')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'profil' ? null : 'profil')}
              className={`${
                isHeroOverlay ? 'text-shadow-hero' : ''
              } flex items-center gap-1 py-2 text-white/95 hover:text-dongkelan-cream transition`}
            >
              Profil Padukuhan <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openDropdown === 'profil' && (
              <div className="absolute left-0 top-full w-52 bg-white text-dongkelan-green rounded-xl shadow-lg border border-emerald-900/10 py-1.5 font-medium text-xs sm:text-sm">
                <Link
                  to="/profil/sejarah"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-dongkelan-bg"
                >
                  Sejarah
                </Link>
                <Link
                  to="/profil/bangunan"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-dongkelan-bg"
                >
                  Bangunan
                </Link>
                <Link
                  to="/profil/potensi"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-dongkelan-bg"
                >
                  Potensi dan Keunggulan
                </Link>
              </div>
            )}
          </div>

          {/* Dropdown Organisasi */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('organisasi')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'organisasi' ? null : 'organisasi')}
              className={`${
                isHeroOverlay ? 'text-shadow-hero' : ''
              } flex items-center gap-1 py-2 text-white/95 hover:text-dongkelan-cream transition`}
            >
              Organisasi <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openDropdown === 'organisasi' && (
              <div className="absolute left-0 top-full w-60 bg-white text-dongkelan-green rounded-xl shadow-lg border border-emerald-900/10 py-1.5 font-medium text-xs sm:text-sm">
                <Link
                  to="/organisasi/lpm"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-dongkelan-bg"
                >
                  Lembaga Pemberdayaan Masyarakat
                </Link>
                <Link
                  to="/organisasi/karang-taruna"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-dongkelan-bg"
                >
                  Karang Taruna
                </Link>
              </div>
            )}
          </div>

          <NavLink
            to="/berita"
            className={({ isActive }) =>
              `${isHeroOverlay ? 'text-shadow-hero' : ''} pb-1 transition ${
                isActive
                  ? 'text-white border-b-2 border-white'
                  : 'text-white/95 hover:text-dongkelan-cream'
              }`
            }
          >
            Berita
          </NavLink>

          <Link
            to={user ? '/admin' : '/login'}
            className="px-4 py-1.5 rounded-full bg-dongkelan-green text-white font-bold text-xs shadow-md hover:bg-dongkelan-green-hover transition border border-white/15"
          >
            {user ? 'Admin' : 'Login'}
          </Link>
        </nav>

        {/* Mobile Compact Bar + Hamburger */}
        <div className="sm:hidden flex items-center gap-2">
          <Link
            to={user ? '/admin' : '/login'}
            onClick={closeAll}
            className="px-3.5 py-1 rounded-full bg-dongkelan-green text-white font-bold text-xs shadow"
          >
            {user ? 'Admin' : 'Login'}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-dongkelan-green/80 text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="sm:hidden bg-dongkelan-green text-white px-4 py-4 space-y-2 text-sm shadow-xl border-t border-white/10">
          <Link to="/" onClick={closeAll} className="block py-2 px-3 rounded-lg hover:bg-white/10 font-semibold">
            Beranda
          </Link>
          <div className="px-3 py-1">
            <p className="text-[11px] uppercase tracking-wider text-dongkelan-cream font-bold mb-1">
              Profil Padukuhan
            </p>
            <div className="pl-3 space-y-1 border-l border-white/20 text-xs">
              <Link to="/profil/sejarah" onClick={closeAll} className="block py-1.5">
                Sejarah
              </Link>
              <Link to="/profil/bangunan" onClick={closeAll} className="block py-1.5">
                Bangunan
              </Link>
              <Link to="/profil/potensi" onClick={closeAll} className="block py-1.5">
                Potensi dan Keunggulan
              </Link>
            </div>
          </div>
          <div className="px-3 py-1">
            <p className="text-[11px] uppercase tracking-wider text-dongkelan-cream font-bold mb-1">
              Organisasi
            </p>
            <div className="pl-3 space-y-1 border-l border-white/20 text-xs">
              <Link to="/organisasi/lpm" onClick={closeAll} className="block py-1.5">
                Lembaga Pemberdayaan Masyarakat
              </Link>
              <Link to="/organisasi/karang-taruna" onClick={closeAll} className="block py-1.5">
                Karang Taruna
              </Link>
            </div>
          </div>
          <Link to="/berita" onClick={closeAll} className="block py-2 px-3 rounded-lg hover:bg-white/10 font-semibold">
            Berita
          </Link>
        </div>
      )}
    </header>
  );
}

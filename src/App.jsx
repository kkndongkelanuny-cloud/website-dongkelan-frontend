import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import NewsListPage from './pages/NewsListPage';
import NewsDetailPage from './pages/NewsDetailPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-dongkelan-bg">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dongkelan-bg text-dongkelan-green font-semibold">
        Memuat sesi admin...
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/berita" element={<NewsListPage />} />
            <Route path="/berita/:slug" element={<NewsDetailPage />} />
            <Route path="/profil/sejarah" element={<ProfilePage pageKey="sejarah" />} />
            <Route path="/profil/bangunan" element={<ProfilePage pageKey="bangunan" />} />
            <Route path="/profil/potensi" element={<ProfilePage pageKey="potensi" />} />
            <Route path="/organisasi/lpm" element={<ProfilePage pageKey="lpm" />} />
            <Route
              path="/organisasi/karang-taruna"
              element={<ProfilePage pageKey="karang-taruna" />}
            />
          </Route>

          {/* Halaman Login berdiri sendiri tanpa Navbar atas, persis desain Figma */}
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

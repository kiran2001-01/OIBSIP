import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';
import LoadingSpinner from '../components/common/LoadingSpinner';

export const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner text="Checking session..." />;
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export const PublicOnlyRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner text="Checking session..." />;
  }

  return user ? <Navigate to="/" replace /> : <Outlet />;
};

export const AdminOnlyRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner text="Checking session..." />;
  }

  return user?.role === 'admin' ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

export const AdminLoginRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner text="Checking session..." />;
  }

  return user?.role === 'admin' ? <Navigate to="/admin" replace /> : <Outlet />;
};

export const AppLayout = () => {
  const location = useLocation();
  const isAdminLoginPage = location.pathname === '/admin/login';

  return (
    <div className="app-shell">
      {!isAdminLoginPage && <Navbar />}
      <div className="app-content">
        <Outlet />
      </div>
      {!isAdminLoginPage && <Footer />}
    </div>
  );
};

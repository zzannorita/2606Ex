import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

function AdminRoute({ children }) {
  const { session, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;
  if (!session) return <Navigate to="/login" replace state={{ from: location }} />;
  // profile이 아직 로딩 중인 경우 대기
  if (!profile) return null;
  if (profile.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export default AdminRoute;

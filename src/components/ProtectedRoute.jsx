import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export default function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to VID entry page, preserving the intended destination
    return <Navigate to="/vid" state={{ from: location.pathname }} replace />;
  }

  return children;
}

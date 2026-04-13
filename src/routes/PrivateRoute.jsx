import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '@/store/slices/authStore';

/**
 * Wraps routes that require authentication.
 * Redirects to /login if user is not authenticated.
 */
const PrivateRoute = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;

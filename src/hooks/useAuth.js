import { useQuery } from 'react-query';
import { authService } from '@/services/auth/authService';
import { QUERY_KEYS } from '@/constants';
import useAuthStore from '@/store/slices/authStore';

/**
 * Hook to fetch and sync logged-in user profile.
 */
export const useAuth = () => {
  const { isAuthenticated, user, setUser, logout } = useAuthStore();

  const { isLoading } = useQuery(
    [QUERY_KEYS.USER],
    authService.getProfile,
    {
      enabled: isAuthenticated && !user,
      onSuccess: (data) => setUser(data),
      onError: () => logout(),
    },
  );

  return { user, isAuthenticated, isLoading, logout };
};

// authUtils.js
import { useAuth } from '../../context/AuthContext';

export function useAuthUtils() {
  const { logout } = useAuth();

  const logoutAndRedirect = async () => {
    await logout();
    // You can add navigation here if needed, e.g.:
    // navigation.navigate('Login');
  };

  return { logoutAndRedirect };
}

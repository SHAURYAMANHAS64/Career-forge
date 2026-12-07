import { useEffect, useState } from 'react';
import { AuthContext } from './auth.context';
import { getMe } from './services/auth.api';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const restoreUser = async () => {
      try {
        const data = await getMe();
        if (isMounted) {
          setUser(data.user);
        }
      } catch (error) {
        if (error?.response?.status !== 401) {
          console.error('Error restoring user session:', error);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    restoreUser();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

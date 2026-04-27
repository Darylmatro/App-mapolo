import { useEffect } from 'react';
import { useAuthStore } from '../store/auth.store';
import { subscribeToAuthState, getUserProfile } from '../services/auth.service';

export function useAuth() {
  const { user, userProfile, isLoading, setUser, setUserProfile, setLoading } = useAuthStore();

  useEffect(() => {
    const unsubscribe = subscribeToAuthState(async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const profile = await getUserProfile(firebaseUser.uid);
        setUserProfile(profile);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return { user, userProfile, isLoading, isAuthenticated: !!user };
}

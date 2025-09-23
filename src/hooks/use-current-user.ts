// Custom hook to easily access session data
// import { useSession } from 'next-auth/react';
import { User } from '@/lib/definitions';

export function useCurrentUser() {
  // TODO: Implement with NextAuth once it's installed
  // const { data: session, status } = useSession();
  
  return {
    user: null as User | null,
    isLoading: false,
    isAuthenticated: false,
    isUnauthenticated: true,
  };
}
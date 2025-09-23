'use client';

// import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react';
import { ReactNode } from 'react';

interface SessionProviderProps {
  children: ReactNode;
  session?: any;
}

export function SessionProvider({ children, session }: SessionProviderProps) {
  // TODO: Implement with NextAuth once it's installed
  return <div>{children}</div>;
  
  // return (
  //   <NextAuthSessionProvider session={session}>
  //     {children}
  //   </NextAuthSessionProvider>
  // );
}
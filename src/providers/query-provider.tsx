'use client';

import { ReactNode } from 'react';
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

interface QueryProviderProps {
  children: ReactNode;
}

// TODO: Uncomment and implement once TanStack Query is installed
// const queryClient = new QueryClient();

export function QueryProvider({ children }: QueryProviderProps) {
  // TODO: Wrap with QueryClientProvider once TanStack Query is installed
  return <div>{children}</div>;
  
  // return (
  //   <QueryClientProvider client={queryClient}>
  //     {children}
  //   </QueryClientProvider>
  // );
}
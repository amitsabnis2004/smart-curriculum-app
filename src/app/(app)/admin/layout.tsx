import { ReactNode } from 'react';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  // TODO: Add role verification logic here
  // Check if user has 'admin' role, redirect if unauthorized
  
  return (
    <div>
      {children}
    </div>
  );
}
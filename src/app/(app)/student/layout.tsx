import { ReactNode } from 'react';

interface StudentLayoutProps {
  children: ReactNode;
}

export default function StudentLayout({ children }: StudentLayoutProps) {
  // TODO: Add role verification logic here
  // Check if user has 'student' role, redirect if unauthorized
  
  return (
    <div>
      {children}
    </div>
  );
}
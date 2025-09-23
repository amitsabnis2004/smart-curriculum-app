import { ReactNode } from 'react';

interface TeacherLayoutProps {
  children: ReactNode;
}

export default function TeacherLayout({ children }: TeacherLayoutProps) {
  // TODO: Add role verification logic here
  // Check if user has 'teacher' role, redirect if unauthorized
  
  return (
    <div>
      {children}
    </div>
  );
}
import type { ReactNode } from 'react';

interface MainContentProps {
  children: ReactNode;
}

export default function MainContent({ children }: MainContentProps) {
  return (
    <main className="main-content" id="main-content">
      {children}
    </main>
  );
}

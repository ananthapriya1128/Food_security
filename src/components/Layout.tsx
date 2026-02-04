import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import { LanguageProvider } from '../context/LangContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className={`${isHome ? '' : 'pt-16'} min-h-[calc(100vh-64px)]`}>
          {children}
        </main>
      </div>
    </LanguageProvider>
  );
};

export default Layout;

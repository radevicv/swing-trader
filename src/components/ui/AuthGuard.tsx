'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import UnauthorizedModal from './UnauthorizedModal';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Proveri da li je korisnik ulogovan
    const checkAuth = () => {
      // Ovo je mock provera - zameni sa stvarnom logikom autentifikacije
      const token = localStorage.getItem('authToken');
      const isLoggedIn = !!token; // ili bilo koja druga logika za proveru autentifikacije
      
      if (!isLoggedIn) {
        setIsAuthenticated(false);
        setShowModal(true);
      } else {
        setIsAuthenticated(true);
      }
    };

    checkAuth();
  }, []);

  const handleCloseModal = () => {
    setShowModal(false);
    router.push('/login');
  };

  // Prikaži loading dok se proverava autentifikacija
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white">Proveravam autentifikaciju...</p>
        </div>
      </div>
    );
  }

  // Ako nije autentifikovan, prikaži modal
  if (!isAuthenticated) {
    return <UnauthorizedModal isOpen={showModal} onClose={handleCloseModal} />;
  }

  // Ako je autentifikovan, prikaži sadržaj
  return <>{children}</>;
}

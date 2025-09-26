'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

interface HeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function Header({ mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  // Funkcija za dobijanje naziva stranice na osnovu putanje
  const getPageTitle = (path: string) => {
    switch (path) {
      case '/dashboard':
        return 'Komandna tabla';
      case '/taskovi':
        return 'Taskovi';
      case '/strategije':
        return 'Strategije';
      case '/instrumenti':
        return 'Instrumenti';
      case '/charts':
        return 'Charts';
      case '/arhiva':
        return 'Arhiva';
      default:
        return 'Komandna tabla';
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          {getPageTitle(pathname)}
        </h1>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden w-10 h-10 bg-[#07617D] text-white rounded-lg shadow-lg flex items-center justify-center"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        {/* User Profile - Desktop */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="w-10 h-10 bg-[#07617D] rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-800 font-medium text-base">Dušan B.</span>
            <span className="text-gray-500 text-sm">dusanb@email.com</span>
          </div>
        </div>
      </div>

      {/* Mobile Full-Screen Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="bg-white h-full w-full flex flex-col">
            {/* Header sa user profilom i close dugmetom */}
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              {/* User profil */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#07617D] rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-800 font-medium text-base">Dušan B.</span>
                  <span className="text-gray-500 text-sm">dusanb@email.com</span>
                </div>
              </div>
              
              {/* Close dugme */}
              <button 
                onClick={closeMobileMenu}
                className="w-10 h-10 bg-gray-100 text-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Navigacija */}
            <div className="flex-1 p-4">
              <nav className="space-y-4">
                <button 
                  onClick={() => { closeMobileMenu(); router.push('/dashboard'); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <span className="text-lg font-medium group-hover:text-white">
                    Komandna tabla
                  </span>
                </button>
                
                <button 
                  onClick={() => { closeMobileMenu(); router.push('/taskovi'); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <span className="text-lg font-medium group-hover:text-white">
                    Taskovi
                  </span>
                </button>
                
                <button 
                  onClick={() => { closeMobileMenu(); router.push('/strategije'); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <span className="text-lg font-medium group-hover:text-white">
                    Strategije
                  </span>
                </button>
                
                <button 
                  onClick={() => { closeMobileMenu(); router.push('/instrumenti'); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <span className="text-lg font-medium group-hover:text-white">
                    Instrumenti
                  </span>
                </button>
                
                <button 
                  onClick={() => { closeMobileMenu(); router.push('/arhiva'); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <span className="text-lg font-medium group-hover:text-white">
                    Arhiva
                  </span>
                </button>
              </nav>
            </div>
            
            {/* Odjava na dnu */}
            <div className="p-4 border-t border-gray-200">
              <button 
                onClick={() => { closeMobileMenu(); router.push('/login'); }}
                className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
              >
                <span className="text-lg font-medium group-hover:text-white">
                  Odjava
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
} 
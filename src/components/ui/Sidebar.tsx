'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { KomandnaTablaLogo } from './KomandnaTablaLogo';
import { TaskoviLogo } from './TaskoviLogo';
import { StrategijeLogo } from './StrategijeLogo';
import { ChartsLogo } from './ChartsLogo';
import { OdjavaLogo } from './OdjavaLogo';
import { Logo } from './Logo';
import { LogoText } from './LogoText';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onLogout: () => void;
}

export default function Sidebar({ 
  sidebarOpen, 
  setSidebarOpen, 
  mobileMenuOpen, 
  setMobileMenuOpen, 
  onLogout 
}: SidebarProps) {
  const router = useRouter();

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`hidden lg:block fixed left-0 top-0 h-full bg-white shadow-lg transition-all duration-300 z-40 ${
        sidebarOpen ? 'w-64' : 'w-20'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16">
            {sidebarOpen ? (
              <div className="flex items-center space-x-2">
                <Logo className="w-8 h-12" />
                <LogoText className="w-36 h-9" />
              </div>
            ) : (
              <Logo className="w-8 h-12" />
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              <button 
                onClick={() => router.push('/dashboard')}
                className="w-full flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
              >
                <KomandnaTablaLogo className="w-6 h-6 group-hover:fill-white transition-colors" />
                {sidebarOpen && (
                  <span className="ml-3 font-medium group-hover:text-white">
                    Komandna tabla
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => router.push('/taskovi')}
                className="w-full flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
              >
                <TaskoviLogo className="w-6 h-6 group-hover:fill-white transition-colors" />
                {sidebarOpen && (
                  <span className="ml-3 font-medium group-hover:text-white">
                    Taskovi
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => router.push('/strategije')}
                className="w-full flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
              >
                <StrategijeLogo className="w-6 h-6" />
                {sidebarOpen && (
                  <span className="ml-3 font-medium group-hover:text-white">
                    Strategije
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => router.push('/instrumenti')}
                className="w-full flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
              >
                <StrategijeLogo className="w-6 h-6" />
                {sidebarOpen && (
                  <span className="ml-3 font-medium group-hover:text-white">
                    Instrumenti
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => router.push('/arhiva')}
                className="w-full flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
              >
                <StrategijeLogo className="w-6 h-6" />
                {sidebarOpen && (
                  <span className="ml-3 font-medium group-hover:text-white">
                    Arhiva
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => router.push('/charts')}
                className="w-full flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
              >
                <ChartsLogo className="w-6 h-6" />
                {sidebarOpen && (
                  <span className="ml-3 font-medium group-hover:text-white">
                    Charts
                  </span>
                )}
              </button>
            </div>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-200 relative">
            <button 
              onClick={onLogout}
              className="w-full flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
            >
              <OdjavaLogo className="w-6 h-6" />
              {sidebarOpen && (
                <span className="ml-3 font-medium group-hover:text-white">
                  Odjava
                </span>
              )}
            </button>
            
            {/* Kružno dugme za uvlаčenje - viri iz sidebara pored odjave */}
            <div className="absolute -right-3 top-1/2 transform -translate-y-1/2">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="w-[1.75rem] h-[1.75rem] bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
              >
                {sidebarOpen ? (
                  <svg className="w-3 h-3" fill="none" stroke="white" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3" fill="none" stroke="white" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            </div>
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
                  onClick={() => { router.push('/dashboard'); closeMobileMenu(); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <KomandnaTablaLogo className="w-6 h-6 group-hover:fill-white transition-colors mr-4" />
                  <span className="text-lg font-medium group-hover:text-white">
                    Komandna tabla
                  </span>
                </button>
                
                <button 
                  onClick={() => { /* router.push('/taskovi'); */ closeMobileMenu(); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <TaskoviLogo className="w-6 h-6 group-hover:fill-white transition-colors mr-4" />
                  <span className="text-lg font-medium group-hover:text-white">
                    Taskovi
                  </span>
                </button>
                
                <button 
                  onClick={() => { router.push('/strategije'); closeMobileMenu(); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <StrategijeLogo className="w-6 h-6 mr-4" />
                  <span className="text-lg font-medium group-hover:text-white">
                    Strategije
                  </span>
                </button>
                
                <button 
                  onClick={() => { router.push('/instrumenti'); closeMobileMenu(); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <StrategijeLogo className="w-6 h-6 mr-4" />
                  <span className="text-lg font-medium group-hover:text-white">
                    Instrumenti
                  </span>
                </button>
                
                <button 
                  onClick={() => { router.push('/arhiva'); closeMobileMenu(); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <StrategijeLogo className="w-6 h-6 mr-4" />
                  <span className="text-lg font-medium group-hover:text-white">
                    Arhiva
                  </span>
                </button>
                
                <button 
                  onClick={() => { router.push('/charts'); closeMobileMenu(); }}
                  className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
                >
                  <ChartsLogo className="w-6 h-6 mr-4" />
                  <span className="text-lg font-medium group-hover:text-white">
                    Charts
                  </span>
                </button>
              </nav>
            </div>
            
            {/* Odjava na dnu */}
            <div className="p-4 border-t border-gray-200">
              <button 
                onClick={() => { onLogout(); closeMobileMenu(); }}
                className="w-full flex items-center px-4 py-4 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group"
              >
                <OdjavaLogo className="w-6 h-6 mr-4" />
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
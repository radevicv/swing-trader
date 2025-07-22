"use client";

import { Logo } from "@/components/ui/Logo";
import { LogoText } from "@/components/ui/LogoText";
import { KomandnaTablaLogo } from "@/components/ui/KomandnaTablaLogo";
import { TaskoviLogo } from "@/components/ui/TaskoviLogo";
import { StrategijeLogo } from "@/components/ui/StrategijeLogo";
import { OdjavaLogo } from "@/components/ui/OdjavaLogo";
import React, { useState } from "react";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-[#F1F1FE] flex">
      {/* Sidebar */}
      <div className={`bg-white shadow-lg transition-all duration-300 ease-in-out flex flex-col ${
        sidebarOpen ? 'w-80' : 'w-20'
      }`}>
                {/* Sadržaj pre dugmeta */}
        <div className={`flex items-center gap-3 mb-8 pl-6 pt-4 ${!sidebarOpen ? 'justify-center' : ''}`}>
          <Logo className="w-8 h-[3.3125rem]" />
          <LogoText className={`w-[14.375rem] h-[2.3125rem] transition-all duration-300 ${!sidebarOpen ? 'opacity-0 hidden' : ''}`} />
        </div>
        
        {/* Navigacija */}
        <div className="p-4 border-b border-gray-200">
          <nav className="space-y-2">
            <a href="#" className={`flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group ${!sidebarOpen ? 'justify-center' : ''}`} style={{ width: sidebarOpen ? '16.9375rem' : '3.125rem', height: '3.125rem', flexShrink: 0 }}>
              <KomandnaTablaLogo className={`w-5 h-5 group-hover:fill-white transition-colors ${sidebarOpen ? 'mr-3' : ''}`} />
              <span className={`transition-all duration-300 ${!sidebarOpen ? 'opacity-0 hidden' : ''} group-hover:text-white`}>
                Komandna tabla
              </span>
            </a>
            <a href="#" className={`flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group ${!sidebarOpen ? 'justify-center' : ''}`} style={{ width: sidebarOpen ? '16.9375rem' : '3.125rem', height: '3.125rem', flexShrink: 0 }}>
              <TaskoviLogo className={`w-5 h-5 group-hover:fill-white transition-colors ${sidebarOpen ? 'mr-3' : ''}`} />
              <span className={`transition-all duration-300 ${!sidebarOpen ? 'opacity-0 hidden' : ''} group-hover:text-white`}>
                Taskovi
              </span>
            </a>
            <a href="#" className={`flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group ${!sidebarOpen ? 'justify-center' : ''}`} style={{ width: sidebarOpen ? '16.9375rem' : '3.125rem', height: '3.125rem', flexShrink: 0 }}>
              <StrategijeLogo className={`w-5 h-5 ${sidebarOpen ? 'mr-3' : ''}`} />
              <span className={`transition-all duration-300 ${!sidebarOpen ? 'opacity-0 hidden' : ''} group-hover:text-white`}>
                Strategije
              </span>
            </a>
          </nav>
        </div>
        
        {/* Odjava i toggle dugme - na dnu */}
        <div className="mt-auto p-4 pb-6 border-t border-gray-200 relative">
          <a href="#" className={`flex items-center px-3 py-2 text-gray-700 rounded-lg hover:bg-[#07617D] hover:text-white transition-colors group ${!sidebarOpen ? 'justify-center' : ''}`} style={{ width: sidebarOpen ? '16.9375rem' : '3.125rem', height: '3.125rem', flexShrink: 0 }}>
            <OdjavaLogo className={`w-5 h-5 ${sidebarOpen ? 'mr-3' : ''}`} />
            <span className={`transition-all duration-300 ${!sidebarOpen ? 'opacity-0 hidden' : ''} group-hover:text-white`}>
              Odjava
            </span>
          </a>
          
          {/* Kružno dugme za uvlаčenje - viri iz sidebara pored odjave */}
          <div className="absolute -right-3 top-1/2 transform -translate-y-1/2">
            <button
              onClick={toggleSidebar}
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

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Komandna tabla</h1>
        <p className="text-gray-600">Dobrodošli u vaš trading dashboard!</p>
      </div>
    </div>
  );
} 
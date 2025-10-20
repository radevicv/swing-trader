"use client";

import { GridRow } from "@/components/ui/GridRow";
import { StatCard } from "@/components/ui/StatCard";
import { useState } from "react";
import { useAccountBalance } from "@/hooks/useAccountBalance";
import { useTasks } from "@/hooks/useTasks";
import AuthGuard from "@/components/ui/AuthGuard";

function DashboardContent() {
  const { accountBalance, loading, error, refreshAccountBalance } = useAccountBalance();
  const { tasks: dashboardTasks, loading: tasksLoading, error: tasksError, refreshTasks } = useTasks();
  const [expandedCards, setExpandedCards] = useState<{ [key: string]: boolean }>({});
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [actionHistory, setActionHistory] = useState<Array<{taskName: string, action: string, timestamp: Date}>>([]);

  const toggleCardExpanded = (taskName: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [taskName]: !prev[taskName]
    }));
  };

  // Funkcija koja pamti kontekst kada se klikne dugme (u pozadini)
  const handleTaskAction = (taskName: string, action: string) => {
    setSelectedTask(taskName);
    
    // Dodajemo akciju u istoriju (u pozadini)
    setActionHistory(prev => [...prev, {
      taskName,
      action,
      timestamp: new Date()
    }]);
    
    // Ispisujemo taskName u konzoli
    console.log(`Task: ${taskName}`);
  };

  // Loading state
  if (loading || tasksLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#07617D] mx-auto"></div>
          <p className="mt-4 text-gray-600">Učitavanje podataka...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || tasksError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">Greška pri učitavanju</div>
          <p className="text-gray-600 mb-4">{error || tasksError}</p>
          <div className="flex gap-3 justify-center">
            <button 
              onClick={refreshAccountBalance}
              className="bg-[#07617D] hover:bg-[#054a5f] text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Osveži Account Balance
            </button>
            <button 
              onClick={refreshTasks}
              className="bg-[#07617D] hover:bg-[#054a5f] text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Osveži Tasks
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        
        {/* Pravougaonici */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 mb-4 lg:mb-8 w-full">
          {/* Bilans stanja */}
          <div className="lg:flex-1">
            <StatCard
              tekst1="Bilans stanja"
              tekst2="Pregled trenutnog stanja"
              novac={accountBalance ? `$${accountBalance.accBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "$0.00"}
              bojaTeksta="white"
              bojaPozadine="#5B8D9D"
              font="font-inter"
            />
          </div>
          
          {/* Nedeljno i Dnevno - wrapper samo za mobilni */}
          <div className="flex flex-row lg:hidden gap-4 w-full">
            {/* Nedeljno */}
            <div className="flex-1">
              <StatCard
                tekst1="Nedeljno"
                tekst2="Ukupan nedeljni profit"
                novac={accountBalance ? `$${accountBalance.weeklyPnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "$0.00"}
                bojaTeksta="#1f2937"
                bojaPozadine="white"
                font="font-inter"
              />
            </div>
            
            {/* Dnevno */}
            <div className="flex-1">
              <StatCard
                tekst1="Dnevno"
                tekst2="Ukupan dnevni profit"
                novac={accountBalance ? `$${accountBalance.dailyPnL.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "$0.00"}
                bojaTeksta="#1f2937"
                bojaPozadine="white"
                font="font-inter"
              />
            </div>
          </div>
          
          {/* Nedeljno - desktop */}
          <div className="hidden lg:block lg:flex-1">
            <StatCard
              tekst1="Nedeljno"
              tekst2="Ukupan nedeljni profit"
              novac={accountBalance ? `$${accountBalance.weeklyPnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "$0.00"}
              bojaTeksta="#1f2937"
              bojaPozadine="white"
              font="font-inter"
            />
          </div>
          
          {/* Dnevno - desktop */}
          <div className="hidden lg:block lg:flex-1">
            <StatCard
              tekst1="Dnevno"
              tekst2="Ukupan dnevni profit"
              novac={accountBalance ? `$${accountBalance.dailyPnL.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "$0.00"}
              bojaTeksta="#1f2937"
              bojaPozadine="white"
              font="font-inter"
            />
          </div>
        </div>
        
        {/* Tabela Aktivnosti */}
        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 flex flex-col">
          {/* Desktop header */}
          <div className="hidden lg:block mb-4 md:mb-6 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">Aktivnosti</h2>
                <p className="text-gray-600 text-sm sm:text-base">Podaci o poslednjim pozicijama ({dashboardTasks.length})</p>
              </div>
              <button 
                onClick={refreshTasks}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Osveži
              </button>
            </div>
          </div>
          
          {/* Desktop Grid View */}
          <div className="hidden lg:block overflow-y-auto flex-1 min-h-0" style={{ maxHeight: 'calc(100vh - 400px)' }}>
            {/* Grid Header */}
            <div className="grid grid-cols-4 gap-4 px-4 border-b border-gray-200 bg-white">
              <div className="text-gray-400 text-[10px] font-medium uppercase">INFORMACIJE O TASKU</div>
              <div className="text-gray-400 text-[10px] font-medium uppercase text-right">STATUS</div>
              <div className="text-gray-400 text-[10px] font-medium uppercase text-right">PROFIT</div>
              <div className="text-gray-400 text-[10px] font-medium uppercase text-right">AKCIJE</div>
            </div>
            
            {/* Grid Rows */}
            {dashboardTasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-2">Nema taskova</div>
                <p className="text-gray-500">Nema aktivnih taskova za prikaz</p>
              </div>
            ) : (
              dashboardTasks.map((task, index) => (
                <div key={task.id}>
                  <div className="grid grid-cols-4 gap-4 px-4 py-4 border-b border-gray-200">
                    {/* INFORMACIJE O TASKU */}
                    <div className="text-gray-800 text-sm">
                      {task.taskName}, {task.instrument.name}, <span className={`${task.positionTypeId === 1 ? 'text-green-600' : 'text-red-600'}`}>{task.positionTypeId === 1 ? 'Long' : 'Short'}</span>, {task.quantity}
                    </div>
                    
                    {/* STATUS */}
                    <div className="flex justify-end">
                      <button className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        task.taskStatusId === 1 
                          ? 'border-gray-300 text-gray-600 bg-gray-50' 
                          : task.taskStatusId === 2
                          ? 'border-blue-300 text-blue-600 bg-blue-50'
                          : 'border-yellow-300 text-yellow-600 bg-yellow-50'
                      }`}>
                        {task.taskStatusId === 1 ? 'Closed' : task.taskStatusId === 2 ? 'Open' : 'Idle'}
                      </button>
                    </div>
                    
                    {/* PROFIT */}
                    <div className="flex justify-end">
                      <div className={`font-semibold text-sm flex items-center ${task.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={task.totalProfit >= 0 ? "M5 10l7-7m0 0l7 7m-7-7v18" : "M19 14l-7 7m0 0l-7-7m7 7V3"} />
                        </svg>
                        ${task.totalProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                    </div>
                    
                    {/* AKCIJE */}
                    <div className="flex justify-end">
                      <button 
                        onClick={() => toggleCardExpanded(task.taskName)}
                        className="w-8 h-8 bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
                      >
                        <svg 
                          className={`w-4 h-4 transition-transform duration-200 ${expandedCards[task.taskName] ? 'rotate-180' : ''}`} 
                          fill="none" 
                          stroke="white" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  {/* Expanded positions for desktop */}
                  {expandedCards[task.taskName] && (
                    <div className="bg-gray-50 border-b border-gray-200">
                      <div className="px-4 py-4">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Pozicije</h3>
                        <div className="space-y-3 max-h-64 overflow-y-auto">
                          {task.positions.map((position, posIndex) => (
                            <div key={posIndex} className="bg-white rounded-lg p-3 border border-gray-200">
                              <div className="grid grid-cols-2 gap-2 mb-2">
                                <div>
                                  <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                                  <div className="text-gray-800 font-semibold text-sm">{position.cycle}/{task.totalCycles}</div>
                                </div>
                                <div>
                                  <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                                  <div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${position.positionStatusId === 2 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                      {position.positionStatusId === 1 ? 'Closed' : position.positionStatusId === 2 ? 'Open' : 'Unknown'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2 mb-2">
                                <div>
                                  <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                                  <div className="text-gray-800 font-semibold text-sm">${position.maxPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                </div>
                                <div>
                                  <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                                  <div className="text-gray-800 font-semibold text-sm">${position.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2 mb-2">
                                <div>
                                  <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                                  <div className="text-gray-800 text-xs">{new Date(position.openingTime).toLocaleString('sr-RS', {
                                    day: '2-digit',
                                    month: '2-digit',
                                    year: '2-digit',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    second: '2-digit'
                                  })}</div>
                                </div>
                                <div>
                                  <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                                  <div className="text-gray-800 text-xs">{new Date(position.closingTime).toLocaleString('sr-RS', {
                                    day: '2-digit',
                                    month: '2-digit',
                                    year: '2-digit',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    second: '2-digit'
                                  })}</div>
                                </div>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                                <div className={`font-semibold text-sm flex items-center ${position.positionProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={position.positionProfit >= 0 ? "M5 10l7-7m0 0l7 7m-7-7v18" : "M19 14l-7 7m0 0l-7-7m7 7V3"} />
                                  </svg>
                                  ${position.positionProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
          
          {/* Mobile Card View */}
          <div className="lg:hidden flex flex-col" style={{ maxHeight: 'calc(100vh - 300px)' }}>
            {/* Mobile header */}
            <div className="mb-4 md:mb-6 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">Aktivnosti</h2>
                  <p className="text-gray-600 text-sm sm:text-base">Podaci o poslednjim pozicijama ({dashboardTasks.length})</p>
                </div>
                <button 
                  onClick={refreshTasks}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200 text-sm"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Osveži
                </button>
              </div>
            </div>
            
            {/* Siva linija iznad kartica */}
            <hr className="border-gray-200 mb-4" />
            
            {/* Mobile cards container */}
            <div className="space-y-0 overflow-y-auto flex-1 min-h-0">
            {dashboardTasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-2">Nema taskova</div>
                <p className="text-gray-500">Nema aktivnih taskova za prikaz</p>
              </div>
            ) : (
              dashboardTasks.map((task, index) => (
                <div key={task.id}>
                  {/* Main card content */}
                  <div className="py-4 px-4">
                    {/* Task info */}
                    <div className="mb-3">
                      <div className="text-gray-500 text-xs uppercase font-medium mb-1">INFORMACIJE O TASKU</div>
                      <div className="text-gray-800 font-semibold text-sm">
                        {task.taskName}, {task.instrument.name}, <span className={`${task.positionTypeId === 1 ? 'text-green-600' : 'text-red-600'}`}>{task.positionTypeId === 1 ? 'Long' : 'Short'}</span>, {task.quantity}
                      </div>
                    </div>
                    
                    {/* Bottom row - Status, Profit, Vidi pozicije */}
                    <div className="flex items-center justify-between">
                      {/* Status */}
                      <div className="text-center">
                        <div className="text-gray-500 text-xs uppercase font-medium mb-1">STATUS</div>
                        <button className={`px-3 py-1 rounded-full text-xs font-medium border ${
                          task.taskStatusId === 1 
                            ? 'border-gray-300 text-gray-600 bg-gray-50' 
                            : task.taskStatusId === 2
                            ? 'border-blue-300 text-blue-600 bg-blue-50'
                            : 'border-yellow-300 text-yellow-600 bg-yellow-50'
                        }`}>
                          {task.taskStatusId === 1 ? 'Closed' : task.taskStatusId === 2 ? 'Open' : 'Idle'}
                        </button>
                      </div>
                      
                      {/* Profit */}
                      <div className="text-center">
                        <div className="text-gray-500 text-xs uppercase font-medium mb-1">PROFIT</div>
                        <div className={`font-semibold text-sm flex items-center justify-center ${task.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={task.totalProfit >= 0 ? "M5 10l7-7m0 0l7 7m-7-7v18" : "M19 14l-7 7m0 0l-7-7m7 7V3"} />
                          </svg>
                          ${task.totalProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                      </div>
                      
                      {/* Vidi pozicije button */}
                      <div className="text-center">
                        <div className="text-gray-500 text-xs uppercase font-medium mb-1">VIDI POZICIJE</div>
                        <button 
                          onClick={() => toggleCardExpanded(task.taskName)}
                          className="w-8 h-8 bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
                        >
                          <svg 
                            className={`w-4 h-4 transition-transform duration-200 ${expandedCards[task.taskName] ? 'rotate-180' : ''}`} 
                            fill="none" 
                            stroke="white" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Siva linija između kartica */}
                  {index < dashboardTasks.length - 1 && (
                    <hr className="border-gray-200" />
                  )}
              
              {/* Expanded positions */}
                  {expandedCards[task.taskName] && (
                <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 rounded-lg p-3">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Pozicije</h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                        {task.positions.map((position, posIndex) => (
                          <div key={posIndex} className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                                <div className="text-gray-800 font-semibold text-sm">{position.cycle}/{task.totalCycles}</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${position.positionStatusId === 2 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                    {position.positionStatusId === 1 ? 'Closed' : position.positionStatusId === 2 ? 'Open' : 'Unknown'}
                                  </span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                                <div className="text-gray-800 font-semibold text-sm">${position.maxPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                                <div className="text-gray-800 font-semibold text-sm">${position.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                                <div className="text-gray-800 text-xs">{new Date(position.openingTime).toLocaleString('sr-RS', {
                                  day: '2-digit',
                                  month: '2-digit',
                                  year: '2-digit',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                  second: '2-digit'
                                })}</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                                <div className="text-gray-800 text-xs">{new Date(position.closingTime).toLocaleString('sr-RS', {
                                  day: '2-digit',
                                  month: '2-digit',
                                  year: '2-digit',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                  second: '2-digit'
                                })}</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                              <div className={`font-semibold text-sm flex items-center ${position.positionProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={position.positionProfit >= 0 ? "M5 10l7-7m0 0l7 7m-7-7v18" : "M19 14l-7 7m0 0l-7-7m7 7V3"} />
                          </svg>
                                ${position.positionProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                      </div>
                    </div>
                        ))}
                  </div>
                </div>
              )}
            </div>
              ))
              )}
            </div>
                </div>
                </div>
                </div>
              </div>
  );
}

export default function Dashboard() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
} 
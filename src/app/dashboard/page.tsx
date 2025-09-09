"use client";

import { GridRow } from "@/components/ui/GridRow";
import { StatCard } from "@/components/ui/StatCard";
import { useState } from "react";
import { useAccountBalance } from "@/hooks/useAccountBalance";
import { useTasks } from "@/hooks/useTasks";

export default function Dashboard() {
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
            <div className="grid grid-cols-7 gap-2 sm:gap-4 py-4 sm:py-6 px-2 sm:px-4 border-b border-gray-200 font-semibold text-gray-700 text-xs sm:text-sm min-w-0 bg-white">
              <div className="truncate min-w-0">IME TASKA</div>
              <div className="truncate min-w-0">INSTRUMENT</div>
              <div className="truncate min-w-0">KOLIČINA</div>
              <div className="truncate min-w-0">POZICIJA</div>
              <div className="flex items-center min-w-0">
                <span className="truncate">DNEVNI PROFIT</span>
                <svg className="ml-1 w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </div>
              <div className="flex items-center min-w-0">
                <span className="truncate">UKUPAN PROFIT</span>
                <svg className="ml-1 w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </div>
              <div className="min-w-0"></div>
            </div>
            
            {/* Grid Rows */}
            {dashboardTasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-2">Nema taskova</div>
                <p className="text-gray-500">Nema aktivnih taskova za prikaz</p>
              </div>
            ) : (
              dashboardTasks.map((task, index) => (
                <GridRow
                  key={task.id}
                  taskName={task.taskName}
                  instrument={task.instrument.name}
                  quantity={task.quantity.toString()}
                  position={task.positionTypeId === 1 ? 'Long' : 'Short'}
                  dailyProfit={task.dailyProfit}
                  totalProfit={task.totalProfit}
                  positions={task.positions.map(position => ({
                    cycle: `${position.cycle}/${task.totalCycles}`,
                    purchaseTime: new Date(position.openingTime).toLocaleString('sr-RS', {
                      day: '2-digit',
                      month: '2-digit',
                      year: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit'
                    }),
                    purchasePrice: position.maxPrice,
                    lastPriceTime: new Date(position.closingTime).toLocaleString('sr-RS', {
                      day: '2-digit',
                      month: '2-digit',
                      year: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit'
                    }),
                    lastPrice: position.currentPrice,
                    status: position.positionStatusId === 1 ? "Otvorena" : "Zatvorena",
                    profit: position.positionProfit
                  }))}
                />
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
            
            {/* Mobile cards container */}
            <div className="space-y-1 sm:space-y-2 md:space-y-3 overflow-y-auto flex-1 min-h-0">
            {/* Mobile Card 1 */}
            <div className="bg-white rounded-lg shadow-md p-2 sm:p-3 md:p-4 border border-gray-200 min-h-0">
              {/* Top Section - 3 columns */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-3 sm:mb-4">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">IME TASKA</div>
                  <div className="text-gray-800 font-semibold text-sm">Stradivarius Ipsum</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">INSTRUMENT</div>
                  <div className="text-gray-800 font-semibold text-sm">#APPL</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">KOLIČINA</div>
                  <div className="text-gray-800 font-semibold text-sm">1234</div>
                </div>
              </div>
              
              {/* Middle Section - 2 columns */}
              <div className="grid grid-cols-2 gap-1 sm:gap-2 md:gap-4 mb-1 sm:mb-2 md:mb-3">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">DNEVNI PROFIT</div>
                  <div className="text-red-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    $345,23
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">UKUPAN PROFIT</div>
                  <div className="text-green-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    $92.289,98
                  </div>
                </div>
              </div>
              
              {/* Bottom Section - actions */}
              <div className="flex justify-between items-center">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Long</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleTaskAction('Stradivarius Ipsum', 'edit')}
                    className="w-[1.75rem] h-[1.75rem] bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
                  >
                    <svg 
                      className={`w-3 h-3 transition-transform duration-200 ${expandedCards['Stradivarius Ipsum'] ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="white" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Expanded positions */}
              {expandedCards['Stradivarius Ipsum'] && (
                <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 rounded-lg p-3">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Pozicije</h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {/* Position 10/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">10/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45.014,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.940,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 12:24:07</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 13:46:10</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-[#CC7973] font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          $374,70
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 9/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">9/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.977,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45.008,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 11:17:06</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 12:22:07</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$150,30
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 8/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">8/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45.018,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.969,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 10:48:07</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 11:16:05</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-[#CC7973] font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          $249,70
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 7/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">7/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45.067,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45.022,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 10:08:03</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 10:47:04</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-[#CC7973] font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          $229,70
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 6/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">6/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.751,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45.052,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">21/07/25 10:22:08</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 10:06:03</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$1.500,30
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 5/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">5/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.825,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.980,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">21/07/25 09:45:15</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">21/07/25 10:20:45</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$295,30
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 4/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">4/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.890,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.955,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">21/07/25 09:12:30</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">21/07/25 09:43:20</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$235,30
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 3/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">3/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.950,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45.020,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">20/07/25 16:30:45</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">21/07/25 09:10:15</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$370,30
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 2/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">2/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.980,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45.035,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">20/07/25 15:45:22</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">20/07/25 16:28:30</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$355,30
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 1/10 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">1/10</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.563,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$44.635,00</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">18/07/25 09:37:13</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">21/07/25 08:34:05</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$355,30
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Mobile Card 2 */}
            <div className="bg-white rounded-lg shadow-md p-2 sm:p-3 md:p-4 border border-gray-200">
              {/* Top Section - 3 columns */}
              <div className="grid grid-cols-3 gap-1 sm:gap-2 md:gap-4 mb-1 sm:mb-2 md:mb-3">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">IME TASKA</div>
                  <div className="text-gray-800 font-semibold text-sm">Misaona Imenica</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">INSTRUMENT</div>
                  <div className="text-gray-800 font-semibold text-sm">#MICR</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">KOLIČINA</div>
                  <div className="text-gray-800 font-semibold text-sm">0765</div>
                </div>
              </div>
              
              {/* Middle Section - 2 columns */}
              <div className="grid grid-cols-2 gap-1 sm:gap-2 md:gap-4 mb-2 sm:mb-3 md:mb-4">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">DNEVNI PROFIT</div>
                  <div className="text-green-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    $56,98
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">UKUPAN PROFIT</div>
                  <div className="text-green-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    $3.345,78
                  </div>
                </div>
              </div>
              
              {/* Bottom Section - actions */}
              <div className="flex justify-between items-center">
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">Short</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleTaskAction('Misaona Imenica', 'edit')}
                    className="w-[1.75rem] h-[1.75rem] bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
                  >
                    <svg 
                      className={`w-3 h-3 transition-transform duration-200 ${expandedCards['Misaona Imenica'] ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="white" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Expanded positions */}
              {expandedCards['Misaona Imenica'] && (
                <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 rounded-lg p-3">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Pozicije</h3>
                  <div className="space-y-3">
                    {/* Position 1 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">5/5</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$280,50</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$275,25</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 14:30:15</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 15:45:22</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$525,00
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 2 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">4/5</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$282,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$278,50</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 13:15:08</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 14:28:45</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$350,00
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Mobile Card 3 */}
            <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
              {/* Top Section - 3 columns */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">IME TASKA</div>
                  <div className="text-gray-800 font-semibold text-sm">Vatrogasna Jedinica</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">INSTRUMENT</div>
                  <div className="text-gray-800 font-semibold text-sm">#USRS</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">KOLIČINA</div>
                  <div className="text-gray-800 font-semibold text-sm">0019</div>
                </div>
              </div>
              
              {/* Middle Section - 2 columns */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">DNEVNI PROFIT</div>
                  <div className="text-red-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    $345,87
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">UKUPAN PROFIT</div>
                  <div className="text-red-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    $32,45
                  </div>
                </div>
              </div>
              
              {/* Bottom Section - actions */}
              <div className="flex justify-between items-center">
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">Short</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleTaskAction('Vatrogasna Jedinica', 'edit')}
                    className="w-[1.75rem] h-[1.75rem] bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
                  >
                    <svg 
                      className={`w-3 h-3 transition-transform duration-200 ${expandedCards['Vatrogasna Jedinica'] ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="white" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Expanded positions */}
              {expandedCards['Vatrogasna Jedinica'] && (
                <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 rounded-lg p-3">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Pozicije</h3>
                  <div className="space-y-3">
                    {/* Position 1 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">3/3</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$45,75</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$47,20</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 09:45:12</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 10:30:45</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-[#CC7973] font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          $145,00
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 2 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">2/3</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$46,20</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$47,80</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 08:30:25</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 09:42:18</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-[#CC7973] font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          $160,00
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Mobile Card 4 */}
            <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
              {/* Top Section - 3 columns */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">IME TASKA</div>
                  <div className="text-gray-800 font-semibold text-sm">Petrika</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">INSTRUMENT</div>
                  <div className="text-gray-800 font-semibold text-sm">#MUND</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">KOLIČINA</div>
                  <div className="text-gray-800 font-semibold text-sm">0004</div>
                </div>
              </div>
              
              {/* Middle Section - 2 columns */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">DNEVNI PROFIT</div>
                  <div className="text-red-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    $345,23
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">UKUPAN PROFIT</div>
                  <div className="text-green-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    $92.289,98
                  </div>
                </div>
              </div>
              
              {/* Bottom Section - actions */}
              <div className="flex justify-between items-center">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Long</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleTaskAction('Petrika', 'edit')}
                    className="w-[1.75rem] h-[1.75rem] bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
                  >
                    <svg 
                      className={`w-3 h-3 transition-transform duration-200 ${expandedCards['Petrika'] ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="white" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Expanded positions */}
              {expandedCards['Petrika'] && (
                <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 rounded-lg p-3">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Pozicije</h3>
                  <div className="space-y-3">
                    {/* Position 1 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">8/8</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$1.250,00</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$1.245,75</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 16:20:30</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 17:35:45</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-[#CC7973] font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          $425,00
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 2 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">7/8</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$1.255,50</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$1.250,25</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 15:10:15</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 16:25:30</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-[#CC7973] font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                          $525,00
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Mobile Card 5 */}
            <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
              {/* Top Section - 3 columns */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">IME TASKA</div>
                  <div className="text-gray-800 font-semibold text-sm">Tasana</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">INSTRUMENT</div>
                  <div className="text-gray-800 font-semibold text-sm">#GOGL</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">KOLIČINA</div>
                  <div className="text-gray-800 font-semibold text-sm">9876</div>
                </div>
              </div>
              
              {/* Middle Section - 2 columns */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">DNEVNI PROFIT</div>
                  <div className="text-green-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    $345,23
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase font-medium mb-1">UKUPAN PROFIT</div>
                  <div className="text-green-600 font-semibold text-sm flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    $92.289,98
                  </div>
                </div>
              </div>
              
              {/* Bottom Section - actions */}
              <div className="flex justify-between items-center">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Long</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleTaskAction('Tasana', 'edit')}
                    className="w-[1.75rem] h-[1.75rem] bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
                  >
                    <svg 
                      className={`w-3 h-3 transition-transform duration-200 ${expandedCards['Tasana'] ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="white" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Expanded positions */}
              {expandedCards['Tasana'] && (
                <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 rounded-lg p-3">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Pozicije</h3>
                  <div className="space-y-3">
                    {/* Position 1 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">12/12</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$185,50</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$187,25</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 18:45:20</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 19:55:30</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$175,00
                        </div>
                      </div>
                    </div>
                    
                    {/* Position 2 */}
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                          <div className="text-gray-800 font-semibold text-sm">11/12</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                          <div>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Zatvorena</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$184,75</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                          <div className="text-gray-800 font-semibold text-sm">$186,50</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                          <div className="text-gray-800 text-xs">24/07/25 17:30:15</div>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                          <div className="text-gray-800 text-xs">24/07/25 18:40:25</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                        <div className="text-green-600 font-semibold text-sm flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                          +$175,00
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            </div>
          </div>
        </div>
      </div>



    </div>
  );
} 
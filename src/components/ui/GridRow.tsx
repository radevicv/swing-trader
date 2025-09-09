import React, { useState } from 'react';

interface Position {
  cycle: string;
  purchaseTime: string;
  purchasePrice: number;
  lastPriceTime: string;
  lastPrice: number;
  status: 'Zatvorena' | 'Otvorena';
  profit: number;
}

interface GridRowProps {
  taskName: string;
  instrument: string;
  quantity: string;
  position: 'Long' | 'Short';
  dailyProfit: number;
  totalProfit: number;
  positions?: Position[];
}

export const GridRow: React.FC<GridRowProps> = ({
  taskName,
  instrument,
  quantity,
  position,
  dailyProfit,
  totalProfit,
  positions = []
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isDailyProfitPositive = dailyProfit >= 0;
  const isTotalProfitPositive = totalProfit >= 0;
  const isLong = position === 'Long';

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const formatCurrency = (value: number) => {
    return `$${Math.abs(value).toLocaleString('de-DE', { minimumFractionDigits: 2 })}`;
  };

  const formatDateTime = (dateTime: string) => {
    return dateTime.replace(' ', ' ').replace(':', ':');
  };

  return (
    <>
      <div className="grid grid-cols-7 gap-2 sm:gap-4 py-4 sm:py-6 px-2 sm:px-4 border-b border-gray-100 min-w-0">
        <div className="text-gray-800 text-xs sm:text-sm truncate min-w-0">{taskName}</div>
        <div className="text-gray-800 text-xs sm:text-sm truncate min-w-0">{instrument}</div>
        <div className="text-gray-800 text-xs sm:text-sm truncate min-w-0">{quantity}</div>
        <div className="min-w-0">
          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
            isLong 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {position}
          </span>
        </div>
        <div className={`font-medium flex items-center text-xs sm:text-sm min-w-0 ${
          isDailyProfitPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
              isDailyProfitPositive 
                ? "M5 10l7-7m0 0l7 7m-7-7v18" 
                : "M19 14l-7 7m0 0l-7-7m7 7V3"
            } />
          </svg>
          <span className="truncate">${Math.abs(dailyProfit).toLocaleString('de-DE', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className={`font-medium flex items-center text-xs sm:text-sm min-w-0 ${
          isTotalProfitPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
              isTotalProfitPositive 
                ? "M5 10l7-7m0 0l7 7m-7-7v18" 
                : "M19 14l-7 7m0 0l-7-7m7 7V3"
            } />
          </svg>
          <span className="truncate">${Math.abs(totalProfit).toLocaleString('de-DE', { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="min-w-0 flex items-center gap-1 sm:gap-2">
          {/* Dropdown arrow button */}
          <button 
            onClick={() => {
              toggleExpanded();
              // Pozivamo handleTaskAction sa taskName-om
              if (typeof window !== 'undefined') {
                console.log(`Task: ${taskName}`);
              }
            }}
            className="w-[1.5rem] h-[1.5rem] sm:w-[1.75rem] sm:h-[1.75rem] bg-[#07617D] border-2 border-[#07617D] rounded-full shadow-lg hover:bg-[#054a5f] hover:border-[#054a5f] transition-all duration-200 flex items-center justify-center"
            title="Prikaži pozicije"
          >
            <svg 
              className={`w-2 h-2 sm:w-3 sm:h-3 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="white" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          

          

        </div>
      </div>
      
      {/* Expanded positions table */}
      {isExpanded && positions.length > 0 && (
        <div className="bg-gray-50 border-b border-gray-100">
          <div className="px-6 py-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Pozicije</h3>
            
            {/* Desktop table */}
            <div className="hidden lg:block overflow-x-auto">
              <div className="max-h-64 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-gray-50">
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-2 font-medium text-gray-700">CIKLUS</th>
                      <th className="text-left py-2 px-2 font-medium text-gray-700">VREME KUPOVINE</th>
                      <th className="text-left py-2 px-2 font-medium text-gray-700">KUPOVNA CENA</th>
                      <th className="text-left py-2 px-2 font-medium text-gray-700">VREME POSLEDNJE CENE</th>
                      <th className="text-left py-2 px-2 font-medium text-gray-700">POSLEDNJA CENA</th>
                      <th className="text-left py-2 px-2 font-medium text-gray-700">STATUS POZICIJE</th>
                      <th className="text-left py-2 px-2 font-medium text-gray-700">PROFIT POZICIJE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {positions.map((pos, index) => {
                      const isProfitPositive = pos.profit >= 0;
                      return (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="py-2 px-2 text-gray-800">{pos.cycle}</td>
                          <td className="py-2 px-2 text-gray-800">{formatDateTime(pos.purchaseTime)}</td>
                          <td className="py-2 px-2 text-gray-800">{formatCurrency(pos.purchasePrice)}</td>
                          <td className="py-2 px-2 text-gray-800">{formatDateTime(pos.lastPriceTime)}</td>
                          <td className="py-2 px-2 text-gray-800">{formatCurrency(pos.lastPrice)}</td>
                          <td className="py-2 px-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              pos.status === 'Zatvorena' 
                                ? 'bg-gray-100 text-gray-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {pos.status}
                            </span>
                          </td>
                          <td className={`py-2 px-2 font-medium flex items-center ${isProfitPositive ? 'text-green-600' : 'text-[#CC7973]'}`}>
                            <svg className="w-3 h-3 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
                                isProfitPositive 
                                  ? "M5 10l7-7m0 0l7 7m-7-7v18" 
                                  : "M19 14l-7 7m0 0l-7-7m7 7V3"
                              } />
                            </svg>
                            {isProfitPositive ? '+' : ''}{formatCurrency(pos.profit)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Mobile cards for positions */}
            <div className="lg:hidden space-y-3">
              {positions.map((pos, index) => {
                const isProfitPositive = pos.profit >= 0;
                return (
                  <div key={index} className="bg-white rounded-lg p-3 border border-gray-200">
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <div>
                        <span className="text-gray-500 text-xs uppercase font-medium">CIKLUS</span>
                        <div className="text-gray-800 font-semibold text-sm">{pos.cycle}</div>
                      </div>
                      <div>
                        <span className="text-gray-500 text-xs uppercase font-medium">STATUS</span>
                        <div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            pos.status === 'Zatvorena' 
                              ? 'bg-gray-100 text-gray-800' 
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {pos.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <div>
                        <span className="text-gray-500 text-xs uppercase font-medium">KUPOVNA CENA</span>
                        <div className="text-gray-800 font-semibold text-sm">{formatCurrency(pos.purchasePrice)}</div>
                      </div>
                      <div>
                        <span className="text-gray-500 text-xs uppercase font-medium">POSLEDNJA CENA</span>
                        <div className="text-gray-800 font-semibold text-sm">{formatCurrency(pos.lastPrice)}</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <div>
                        <span className="text-gray-500 text-xs uppercase font-medium">VREME KUPOVINE</span>
                        <div className="text-gray-800 text-xs">{formatDateTime(pos.purchaseTime)}</div>
                      </div>
                      <div>
                        <span className="text-gray-500 text-xs uppercase font-medium">VREME POSLEDNJE CENE</span>
                        <div className="text-gray-800 text-xs">{formatDateTime(pos.lastPriceTime)}</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-xs uppercase font-medium">PROFIT POZICIJE</span>
                      <div className={`font-semibold text-sm flex items-center ${isProfitPositive ? 'text-green-600' : 'text-[#CC7973]'}`}>
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
                            isProfitPositive 
                              ? "M5 10l7-7m0 0l7 7m-7-7v18" 
                              : "M19 14l-7 7m0 0l-7-7m7 7V3"
                          } />
                        </svg>
                        {isProfitPositive ? '+' : ''}{formatCurrency(pos.profit)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}; 
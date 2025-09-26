'use client';

import React from 'react';

interface TaskRowProps {
  taskName: string;
  instrument: string;
  taskStatus: 'Open' | 'Closed' | 'Idle';
  quantity: number;
  position: 'Long' | 'Short';
  cycles: string; // format: "9 / 10"
  totalProfit: number;
  hasEntryStrategy: boolean;
  hasExitStrategy: boolean;
  isSelected?: boolean;
  onClick?: () => void;
  onClose?: () => void;
  onSettings?: () => void;
  onDelete?: () => void;
  onRefresh?: () => void;
}

export const TaskRow: React.FC<TaskRowProps> = ({
  taskName,
  instrument,
  taskStatus,
  quantity,
  position,
  cycles,
  totalProfit,
  hasEntryStrategy,
  hasExitStrategy,
  isSelected = false,
  onClick,
  onClose,
  onSettings,
  onDelete,
  onRefresh
}) => {
  const isProfitPositive = totalProfit >= 0;
  const isLong = position === 'Long';

  const baseRowClasses = "border-b border-gray-100 transition-colors duration-150";
  const selectedClasses = isSelected ? "bg-blue-50 border-blue-200" : "hover:bg-gray-50";
  const clickableClasses = onClick ? "cursor-pointer" : "";

  return (
    <>
      {/* Desktop Grid View */}
      <div 
        className={`hidden lg:grid grid-cols-8 gap-4 py-4 px-4 ${baseRowClasses} ${selectedClasses} ${clickableClasses}`}
        onClick={onClick}
      >
        {/* IME TASKA */}
        <div className="flex items-center min-w-0">
          <div className={`w-1 h-6 rounded-full mr-2 flex-shrink-0 ${
            taskStatus === 'Open' 
              ? 'bg-blue-500' 
              : taskStatus === 'Closed'
              ? 'bg-gray-500'
              : 'bg-yellow-500'
          }`}></div>
          <span className="text-gray-800 text-sm truncate">{taskName}</span>
        </div>

        {/* INSTRUMENT */}
        <div className="flex items-center min-w-0">
          <span className="text-gray-800 text-sm truncate">{instrument}</span>
        </div>

        {/* STATUS TASKA */}
        <div className="flex items-center min-w-0">
          <button className={`px-3 py-1 rounded-full text-xs font-medium border ${
            taskStatus === 'Open' 
              ? 'border-blue-300 text-blue-600 bg-blue-50' 
              : taskStatus === 'Closed'
              ? 'border-gray-300 text-gray-600 bg-gray-50'
              : 'border-yellow-300 text-yellow-600 bg-yellow-50'
          }`}>
            {taskStatus}
          </button>
        </div>

        {/* KOLICINA */}
        <div className="flex items-center min-w-0">
          <span className="text-gray-800 text-sm">{quantity}</span>
        </div>

        {/* POZICIJA */}
        <div className="flex items-center min-w-0">
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
            isLong 
              ? 'border-green-300 text-green-600 bg-green-50' 
              : 'border-red-300 text-red-600 bg-red-50'
          }`}>
            {position}
          </span>
        </div>

        {/* CIKLUSI */}
        <div className="flex items-center min-w-0">
          <span className="text-gray-800 text-sm">{cycles}</span>
        </div>

        {/* UKUPAN PROFIT */}
        <div className="flex items-center min-w-0">
          <div className={`flex items-center ${isProfitPositive ? 'text-green-600' : 'text-red-600'}`}>
            <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
                isProfitPositive 
                  ? "M5 10l7-7m0 0l7 7m-7-7v18" 
                  : "M19 14l-7 7m0 0l-7-7m7 7V3"
              } />
            </svg>
            <span className="font-medium text-sm">
              ${Math.abs(totalProfit).toFixed(2)}
            </span>
          </div>
        </div>

        {/* STRATEGIJA */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex gap-1 -ml-2">
            {hasEntryStrategy && (
              <button className="px-2 py-1 rounded text-xs font-medium border border-green-300 text-green-600 bg-green-50">
                Ulazna
              </button>
            )}
            {hasExitStrategy && (
              <button className="px-2 py-1 rounded text-xs font-medium border border-red-300 text-red-600 bg-red-50">
                Izlazna
              </button>
            )}
          </div>
          
          {/* Action buttons */}
          <div className="flex items-center gap-1 ml-auto">
            {/* Refresh button - shown when task is closed */}
            {taskStatus === 'Closed' && onRefresh && (
              <button 
                onClick={onRefresh}
                className="w-6 h-6 bg-blue-500 hover:bg-blue-600 rounded flex items-center justify-center transition-colors"
                title="Osveži"
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            )}
            
            {/* Close button - shown when task is not closed */}
            {taskStatus !== 'Closed' && onClose && (
              <button 
                onClick={onClose}
                className="w-6 h-6 bg-red-500 hover:bg-red-600 rounded flex items-center justify-center transition-colors"
                title="Zatvori"
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            
            {onSettings && (
              <button 
                onClick={onSettings}
                className="w-6 h-6 bg-gray-400 hover:bg-gray-500 rounded flex items-center justify-center transition-colors"
                title="Podešavanja"
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              </button>
            )}
            
            {onDelete && (
              <button 
                onClick={onDelete}
                className="w-6 h-6 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors"
                title="Obriši"
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Card View */}
      <div 
        className={`lg:hidden bg-white rounded-lg p-4 border mb-4 shadow-sm transition-colors duration-150 ${
          isSelected 
            ? 'border-blue-300 bg-blue-50' 
            : 'border-gray-200 hover:bg-gray-50'
        } ${clickableClasses}`}
        onClick={onClick}
      >
        {/* Header with task name and status */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <div className={`w-1 h-6 rounded-full mr-2 ${
              taskStatus === 'Open' 
                ? 'bg-blue-500' 
                : taskStatus === 'Closed'
                ? 'bg-gray-500'
                : 'bg-yellow-500'
            }`}></div>
            <span className="text-gray-800 font-semibold text-sm">{taskName}</span>
          </div>
          <button className={`px-3 py-1 rounded-full text-xs font-medium border ${
            taskStatus === 'Open' 
              ? 'border-blue-300 text-blue-600 bg-blue-50' 
              : taskStatus === 'Closed'
              ? 'border-gray-300 text-gray-600 bg-gray-50'
              : 'border-yellow-300 text-yellow-600 bg-yellow-50'
          }`}>
            {taskStatus}
          </button>
        </div>

        {/* Main info grid */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <span className="text-gray-500 text-xs uppercase font-medium">INSTRUMENT</span>
            <div className="text-gray-800 font-semibold text-sm">{instrument}</div>
          </div>
          <div>
            <span className="text-gray-500 text-xs uppercase font-medium">POZICIJA</span>
            <div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                isLong 
                  ? 'border-green-300 text-green-600 bg-green-50' 
                  : 'border-red-300 text-red-600 bg-red-50'
              }`}>
                {position}
              </span>
            </div>
          </div>
          <div>
            <span className="text-gray-500 text-xs uppercase font-medium">KOLIČINA</span>
            <div className="text-gray-800 font-semibold text-sm">{quantity}</div>
          </div>
          <div>
            <span className="text-gray-500 text-xs uppercase font-medium">CIKLUSI</span>
            <div className="text-gray-800 font-semibold text-sm">{cycles}</div>
          </div>
        </div>

        {/* Profit section */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-gray-500 text-xs uppercase font-medium">UKUPAN PROFIT</span>
          <div className={`flex items-center ${isProfitPositive ? 'text-green-600' : 'text-red-600'}`}>
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
                isProfitPositive 
                  ? "M5 10l7-7m0 0l7 7m-7-7v18" 
                  : "M19 14l-7 7m0 0l-7-7m7 7V3"
              } />
            </svg>
            <span className="font-semibold text-sm">
              ${Math.abs(totalProfit).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Strategy buttons */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2 -ml-1">
            {hasEntryStrategy && (
              <button className="px-2 py-1 rounded text-xs font-medium border border-green-300 text-green-600 bg-green-50">
                Ulazna
              </button>
            )}
            {hasExitStrategy && (
              <button className="px-2 py-1 rounded text-xs font-medium border border-red-300 text-red-600 bg-red-50">
                Izlazna
              </button>
            )}
          </div>
          
          {/* Action buttons */}
          <div className="flex items-center gap-1">
            {/* Refresh button - shown when task is closed */}
            {taskStatus === 'Closed' && onRefresh && (
              <button 
                onClick={onRefresh}
                className="w-6 h-6 bg-blue-500 hover:bg-blue-600 rounded flex items-center justify-center transition-colors"
                title="Osveži"
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            )}
            
            {/* Close button - shown when task is not closed */}
            {taskStatus !== 'Closed' && onClose && (
              <button 
                onClick={onClose}
                className="w-6 h-6 bg-red-500 hover:bg-red-600 rounded flex items-center justify-center transition-colors"
                title="Zatvori"
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            
            {onSettings && (
              <button 
                onClick={onSettings}
                className="w-6 h-6 bg-gray-400 hover:bg-gray-500 rounded flex items-center justify-center transition-colors"
                title="Podešavanja"
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              </button>
            )}
            
            {onDelete && (
              <button 
                onClick={onDelete}
                className="w-6 h-6 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors"
                title="Obriši"
              >
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}; 
'use client';

import { TaskRow } from '@/components/ui/TaskRow';
import { useState } from 'react';
import { Task } from '@/types/types';
import { useTasks } from '@/hooks/useTasks';

export default function TaskoviPage() {
  const { tasks, loading, error, refreshTasks } = useTasks();
  const [selectedTaskIndex, setSelectedTaskIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    taskName: '',
    instrument: '',
    quantity: 0,
    cycles: 0,
    position: 'Long' as 'Long' | 'Short',
    maxLoss: 0,
    closeAtEndOfDay: false,
    buyOnCreation: false,
    entryStrategy: '',
    minProfitPerCycle: 0,
    maxLossPerCycle: 0,
    trailSize: 0
  });

  const handleTaskClick = (index: number) => {
    setSelectedTaskIndex(index);
    console.log(`Selected task: ${tasks[index].taskName}`);
  };

  const handleClose = (taskName: string) => {
    console.log(`Close task: ${taskName}`);
  };

  const handleSettings = (taskName: string) => {
    console.log(`Settings for task: ${taskName}`);
  };

  const handleDelete = (taskName: string) => {
    console.log(`Delete task: ${taskName}`);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    
    // Create new task from form data
    const newTask = {
      taskName: formData.taskName,
      instrument: formData.instrument,
      taskStatus: "Open" as const,
      quantity: formData.quantity,
      position: formData.position as "Long" | "Short",
      cycles: `0 / ${formData.cycles}`,
      totalProfit: 0,
      hasEntryStrategy: formData.entryStrategy !== '',
      hasExitStrategy: true // Assuming exit strategy is always true for now
    };

    // Add new task to the list
    // Note: In a real app, you'd send this to the API first
    // For now, we'll just refresh the list
    refreshTasks();
    
    setIsModalOpen(false);
    // Reset form
    setFormData({
      taskName: '',
      instrument: '',
      quantity: 0,
      cycles: 0,
      position: 'Long',
      maxLoss: 0,
      closeAtEndOfDay: false,
      buyOnCreation: false,
      entryStrategy: '',
      minProfitPerCycle: 0,
      maxLossPerCycle: 0,
      trailSize: 0
    });
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#07617D] mx-auto"></div>
          <p className="mt-4 text-gray-600">Učitavanje taskova...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">Greška pri učitavanju</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={refreshTasks}
            className="bg-[#07617D] hover:bg-[#054a5f] text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            Pokušaj ponovo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Kreirani taskovi</h1>
              <p className="text-gray-600 mt-1">Podaci o taskovima ({tasks.length})</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={refreshTasks}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Osveži
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-[#07617D] hover:bg-[#054a5f] text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-200"
              >
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-[#07617D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="font-medium">Novi task</span>
              </button>
            </div>
          </div>
        </div>

        {/* Grid Container */}
        <div className="flex-1 overflow-auto bg-white">
          {/* Grid Header - Desktop Only */}
          <div className="hidden lg:grid grid-cols-8 gap-4 py-4 px-4 bg-white border-b border-gray-200">
            <div className="text-gray-700 text-sm font-semibold">IME TASKA</div>
            <div className="text-gray-700 text-sm font-semibold">INSTRUMENT</div>
            <div className="text-gray-700 text-sm font-semibold flex items-center">
              STATUS TASKA
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </div>
            <div className="text-gray-700 text-sm font-semibold">KOLICINA</div>
            <div className="text-gray-700 text-sm font-semibold">POZICIJA</div>
            <div className="text-gray-700 text-sm font-semibold">CIKLUSI</div>
            <div className="text-gray-700 text-sm font-semibold">UKUPAN PROFIT</div>
            <div className="text-gray-700 text-sm font-semibold">STRATEGIJA</div>
          </div>

          {/* Task Rows */}
          {tasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-2">Nema taskova</div>
              <p className="text-gray-500">Kreirajte prvi task da počnete</p>
            </div>
          ) : (
            tasks.map((task, index) => (
              <TaskRow
                key={task.id}
                taskName={task.taskName}
                instrument={task.instrument.name}
                taskStatus={task.taskStatusId === 1 ? 'Open' : task.taskStatusId === 2 ? 'Closed' : 'Idle'}
                quantity={task.quantity}
                position={task.positionTypeId === 1 ? 'Long' : 'Short'}
                cycles={`${task.currentCycle} / ${task.totalCycles}`}
                totalProfit={task.totalProfit}
                hasEntryStrategy={task.entryStratgyId > 0}
                hasExitStrategy={true}
                isSelected={selectedTaskIndex === index}
                onClick={() => handleTaskClick(index)}
                onClose={() => handleClose(task.taskName)}
                onSettings={() => handleSettings(task.taskName)}
                onDelete={() => handleDelete(task.taskName)}
              />
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[80vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Novi task</h2>
                <p className="text-gray-600 mt-1">Kreiraj novi task</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-3">
              {/* IME TASKA */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">IME TASKA</label>
                <input
                  type="text"
                  value={formData.taskName}
                  onChange={(e) => handleInputChange('taskName', e.target.value)}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                />
              </div>

              {/* INSTRUMENT */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">INSTRUMENT</label>
                <select
                  value={formData.instrument}
                  onChange={(e) => handleInputChange('instrument', e.target.value)}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                >
                  <option value="">Izaberi instrument</option>
                  <option value="Apple Stock">Apple Stock</option>
                  <option value="Microsoft Stock">Microsoft Stock</option>
                  <option value="Ym">Ym</option>
                  <option value="Ym septembar">Ym septembar</option>
                </select>
              </div>

              {/* KOLIČINA i BROJ CIKLUSA */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">KOLIČINA</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => handleInputChange('quantity', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">BROJ CIKLUSA</label>
                  <input
                    type="number"
                    value={formData.cycles}
                    onChange={(e) => handleInputChange('cycles', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                  />
                </div>
              </div>

              {/* POZICIJA i UKUPNI MAKSIMALNI GUBITAK */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">POZICIJA</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleInputChange('position', 'Long')}
                      className={`px-4 py-1.5 rounded-md border transition-colors ${
                        formData.position === 'Long'
                          ? 'bg-[#07617D] text-white border-[#07617D]'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      LONG
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInputChange('position', 'Short')}
                      className={`px-4 py-1.5 rounded-md border transition-colors ${
                        formData.position === 'Short'
                          ? 'bg-[#07617D] text-white border-[#07617D]'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      SHORT
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">UKUPNI MAKSIMALNI GUBITAK</label>
                  <input
                    type="number"
                    value={formData.maxLoss}
                    onChange={(e) => handleInputChange('maxLoss', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                  />
                </div>
              </div>

              {/* ZATVORI POZICIJU NA KRAJU DANA */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="closeAtEndOfDay"
                  checked={formData.closeAtEndOfDay}
                  onChange={(e) => handleInputChange('closeAtEndOfDay', e.target.checked)}
                  className="w-4 h-4 text-[#07617D] border-gray-300 rounded focus:ring-[#07617D] focus:ring-2"
                />
                <label htmlFor="closeAtEndOfDay" className="ml-2 text-sm text-gray-700">
                  ZATVORI POZICIJU NA KRAJU DANA
                </label>
              </div>

              {/* KUPI NA KREIRANJU */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="buyOnCreation"
                  checked={formData.buyOnCreation}
                  onChange={(e) => handleInputChange('buyOnCreation', e.target.checked)}
                  className="w-4 h-4 text-[#07617D] border-gray-300 rounded focus:ring-[#07617D] focus:ring-2"
                />
                <label htmlFor="buyOnCreation" className="ml-2 text-sm text-gray-700">
                  KUPI NA KREIRANJU
                </label>
              </div>

              {/* ULAZNA STRATEGIJA */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ULAZNA STRATEGIJA</label>
                <select
                  value={formData.entryStrategy}
                  onChange={(e) => handleInputChange('entryStrategy', e.target.value)}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                >
                  <option value="">Izaberi strategiju</option>
                  <option value="Str exp 24">Str exp 24</option>
                  <option value="Prva strategija">Prva strategija</option>
                  <option value="ema">ema</option>
                  <option value="Duza strategija">Duza strategija</option>
                </select>
              </div>

              {/* MINIMALNI PROFIT PO CIKLUSU i MAKSIMALNI GUBITAK PO CIKLUSU */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">MINIMALNI PROFIT PO CIKLUSU</label>
                  <input
                    type="number"
                    value={formData.minProfitPerCycle}
                    onChange={(e) => handleInputChange('minProfitPerCycle', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">MAKSIMALNI GUBITAK PO CIKLUSU</label>
                  <input
                    type="number"
                    value={formData.maxLossPerCycle}
                    onChange={(e) => handleInputChange('maxLossPerCycle', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                  />
                </div>
              </div>

              {/* VELIČINA TRAIL-A */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">VELIČINA TRAIL-A</label>
                <input
                  type="number"
                  value={formData.trailSize}
                  onChange={(e) => handleInputChange('trailSize', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end p-6 border-t border-gray-200">
              <button
                onClick={handleSubmit}
                className="bg-[#07617D] hover:bg-[#054a5f] text-white px-6 py-2 rounded-md font-medium transition-colors duration-200"
              >
                Dodaj
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 
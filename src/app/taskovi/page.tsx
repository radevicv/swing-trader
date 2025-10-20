'use client';

import { TaskRow } from '@/components/ui/TaskRow';
import { useState, useEffect } from 'react';
import { Task } from '@/types/types';
import { useTasks } from '@/hooks/useTasks';
import { useInstruments } from '@/hooks/useInstruments';
import { useStrategies } from '@/hooks/useStrategies';
import AuthGuard from '@/components/ui/AuthGuard';

function TaskoviPageContent() {
  const { tasks, loading, error, refreshTasks, createTask } = useTasks();
  const { instruments } = useInstruments();
  const { strategies } = useStrategies();

  // Set default values when instruments and strategies are loaded
  useEffect(() => {
    if (instruments.length > 0 && !formData.instrument) {
      setFormData(prev => ({ ...prev, instrument: instruments[0].name }));
    }
    if (strategies.length > 0 && !formData.entryStrategy) {
      setFormData(prev => ({ ...prev, entryStrategy: strategies[0].name }));
    }
  }, [instruments, strategies]);
  const [selectedTaskIndex, setSelectedTaskIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});
  const [touchedFields, setTouchedFields] = useState<{[key: string]: boolean}>({});
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    taskName: '',
    instrument: '',
    quantity: 0,
    cycles: 0,
    position: 'Long' as 'Long' | 'Short',
    maxLoss: 0,
    closeAtEndOfDay: false,
    buyOnCreation: false,
    entryStrategyEnabled: true,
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

  const handleRefresh = (taskName: string) => {
    console.log(`Refresh task: ${taskName}`);
    // TODO: Implement refresh logic
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateField = (fieldName: string, value: any) => {
    const errors = { ...validationErrors };
    
    switch(fieldName) {
      case 'taskName':
        if (!value || value.trim() === '') {
          errors.taskName = 'Ime taska je obavezno polje';
        } else {
          delete errors.taskName;
        }
        break;
      case 'instrument':
        if (!value) {
          errors.instrument = 'Instrument je obavezno polje';
        } else {
          delete errors.instrument;
        }
        break;
      case 'quantity':
        if (!value || value <= 0) {
          errors.quantity = 'Količina mora biti veća od 0';
        } else {
          delete errors.quantity;
        }
        break;
      case 'cycles':
        if (!value || value <= 0) {
          errors.cycles = 'Broj ciklusa mora biti veći od 0';
        } else {
          delete errors.cycles;
        }
        break;
      case 'maxLoss':
        if (!value || value <= 0) {
          errors.maxLoss = 'Ukupni maksimalni gubitak mora biti veći od 0.00';
        } else {
          delete errors.maxLoss;
        }
        break;
      case 'minProfitPerCycle':
        if (!value || value <= 0) {
          errors.minProfitPerCycle = 'Minimalni profit po ciklusu mora biti veći od 0.00';
        } else {
          delete errors.minProfitPerCycle;
        }
        break;
      case 'maxLossPerCycle':
        if (!value || value <= 0) {
          errors.maxLossPerCycle = 'Maksimalni gubitak po ciklusu mora biti veći od 0.00';
        } else {
          delete errors.maxLossPerCycle;
        }
        break;
      case 'trailSize':
        if (!value || value <= 0) {
          errors.trailSize = 'Veličina trail-a mora biti veća od 0.00';
        } else {
          delete errors.trailSize;
        }
        break;
      case 'position':
        if (!value) {
          errors.position = 'Tip pozicije mora biti odabran';
        } else {
          delete errors.position;
        }
        break;
    }
    
    setValidationErrors(errors);
  };

  const markFieldAsTouched = (fieldName: string) => {
    setTouchedFields(prev => ({ ...prev, [fieldName]: true }));
  };

  const hasError = (fieldName: string) => {
    return touchedFields[fieldName] && validationErrors[fieldName];
  };

  const resetForm = () => {
    setFormData({
      taskName: '',
      instrument: '',
      quantity: 0,
      cycles: 0,
      position: 'Long' as 'Long' | 'Short',
      maxLoss: 0,
      closeAtEndOfDay: false,
      buyOnCreation: false,
      entryStrategyEnabled: true,
      entryStrategy: '',
      minProfitPerCycle: 0,
      maxLossPerCycle: 0,
      trailSize: 0
    });
    setValidationErrors({});
    setTouchedFields({});
  };

  const handleSubmit = async () => {
    console.log('Form submitted with data:', formData);
    
    // Validiraj sva obavezna polja
    const fieldsToValidate = ['taskName', 'quantity', 'cycles', 'maxLoss', 'minProfitPerCycle', 'maxLossPerCycle', 'trailSize'];
    
    // Označi sva polja kao "dodirnuta"
    const newTouchedFields: {[key: string]: boolean} = {};
    fieldsToValidate.forEach(field => {
      newTouchedFields[field] = true;
    });
    setTouchedFields(newTouchedFields);
    
    // Validiraj sva polja
    fieldsToValidate.forEach(field => {
      validateField(field, (formData as any)[field]);
    });
    
    // Proveri da li ima grešaka
    const hasErrors = fieldsToValidate.some(field => {
      const value = (formData as any)[field];
      if (field === 'taskName') return !value || value.trim() === '';
      return !value || value <= 0;
    });
    
    console.log('Validation errors:', validationErrors);
    console.log('Has errors:', hasErrors);
    
    if (hasErrors) {
      console.log('Form has validation errors, not submitting');
      return; // Ne šalji formu ako ima grešaka
    }
    
    try {
      console.log('Starting task creation...');
      setIsCreating(true);
      
      // Find selected instrument and strategy IDs
      const selectedInstrument = instruments.find(inst => inst.name === formData.instrument);
      const selectedStrategy = strategies.find(strat => strat.name === formData.entryStrategy);
      
      console.log('Available instruments:', instruments);
      console.log('Available strategies:', strategies);
      console.log('Form instrument:', formData.instrument);
      console.log('Form entry strategy:', formData.entryStrategy);
      console.log('Selected instrument:', selectedInstrument);
      console.log('Selected strategy:', selectedStrategy);
      
      // Create task data for API
      const taskData = {
        id: 0,
        taskName: formData.taskName,
        quantity: formData.quantity,
        dailyProfit: 0,
        totalProfit: 0,
        totalMaxLoss: formData.maxLoss,
        maxLossPerCycle: formData.maxLossPerCycle,
        minProfitPerCycle: formData.minProfitPerCycle,
        trailStart: formData.trailSize,
        currentCycle: 0,
        totalCycles: formData.cycles,
        closeEndOfTheDay: formData.closeAtEndOfDay,
        taskStatusId: 2, // Open status
        positionTypeId: formData.position === 'Long' ? 1 : 2,
        instrumentId: selectedInstrument?.id || 0,
        userId: 1, // TODO: Get from user context or token
        entryStratgyId: selectedStrategy?.id || 0,
        buyOnCreation: formData.buyOnCreation
      };

      // Validate required fields
      if (!selectedInstrument) {
        throw new Error('Molimo odaberite instrument');
      }
      
      if (!selectedStrategy) {
        throw new Error('Molimo odaberite ulaznu strategiju');
      }

      console.log('Task data to send:', taskData);

      // Create task via API
      console.log('Calling createTask API...');
      await createTask(taskData);
      console.log('Task created successfully!');
      
      setIsModalOpen(false);
      resetForm();
    } catch (error) {
      console.error('Error creating task:', error);
      // Error is already handled in createTask function
    } finally {
      setIsCreating(false);
    }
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
          <div className="hidden lg:grid grid-cols-8 gap-4 px-4 bg-white border-b border-gray-200">
            <div className="text-gray-400 text-[10px] font-medium uppercase">IME TASKA</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase">INSTRUMENT</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase flex items-center">
              STATUS TASKA
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </div>
            <div className="text-gray-400 text-[10px] font-medium uppercase">KOLICINA</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase">POZICIJA</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase">CIKLUSI</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase">UKUPAN PROFIT</div>
            <div className="text-gray-400 text-[10px] font-medium uppercase">STRATEGIJA</div>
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
                taskStatus={task.taskStatusId === 1 ? 'Closed' : task.taskStatusId === 2 ? 'Open' : 'Idle'}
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
                onRefresh={() => handleRefresh(task.taskName)}
              />
            ))
          )}
        </div>
      </div>

      
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl max-w-xl w-full max-h-[80vh] overflow-y-auto">
           
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-[#07617D] to-[#5fb3c9]">
              <div>
                <h2 className="text-2xl font-bold text-white">Novi task</h2>
                <p className="text-white mt-1">Kreiraj novi task</p>
              </div>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

        
            <div className="p-6 space-y-3">
             
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Ime taska</label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.taskName}
                    onChange={(e) => {
                      handleInputChange('taskName', e.target.value);
                      if (touchedFields.taskName) {
                        validateField('taskName', e.target.value);
                      }
                    }}
                    onBlur={() => {
                      markFieldAsTouched('taskName');
                      validateField('taskName', formData.taskName);
                    }}
                    placeholder="Unesite ime taska"
                    className={`w-full px-3 py-1.5 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent placeholder-gray-400 ${
                      hasError('taskName') ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                </div>
                {hasError('taskName') && (
                  <p className="text-red-500 text-xs mt-1">{validationErrors.taskName}</p>
                )}
              </div>

              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center">
                  <svg className="w-3 h-3 text-[#07617D] mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                  Instrument
                </label>
                <div className="relative">
                  <select
                    value={formData.instrument || (instruments.length > 0 ? instruments[0].name : '')}
                    onChange={(e) => handleInputChange('instrument', e.target.value)}
                    className="w-full px-3 py-1.5 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent bg-white text-gray-600 appearance-none"
                  >
                    {instruments.map((instrument) => (
                      <option key={instrument.id} value={instrument.name} className="text-gray-600">
                        {instrument.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Količina</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : parseInt(e.target.value) || '';
                      handleInputChange('quantity', value);
                      if (touchedFields.quantity) {
                        validateField('quantity', value);
                      }
                    }}
                    onBlur={() => {
                      markFieldAsTouched('quantity');
                      validateField('quantity', formData.quantity);
                    }}
                    className={`w-full px-3 py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent ${
                      hasError('quantity') ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {hasError('quantity') && (
                    <p className="text-red-500 text-xs mt-1">{validationErrors.quantity}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Broj ciklusa</label>
                  <input
                    type="number"
                    value={formData.cycles}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : parseInt(e.target.value) || '';
                      handleInputChange('cycles', value);
                      if (touchedFields.cycles) {
                        validateField('cycles', value);
                      }
                    }}
                    onBlur={() => {
                      markFieldAsTouched('cycles');
                      validateField('cycles', formData.cycles);
                    }}
                    className={`w-full px-3 py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent ${
                      hasError('cycles') ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {hasError('cycles') && (
                    <p className="text-red-500 text-xs mt-1">{validationErrors.cycles}</p>
                  )}
                </div>
              </div>

              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Tip pozicije</label>
                <div className="flex gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => handleInputChange('position', 'Long')}
                    className={`flex-1 px-4 py-2 rounded-md border transition-colors flex items-center justify-center gap-2 ${
                      formData.position === 'Long'
                        ? 'bg-green-100 text-green-700 border-green-400'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    LONG
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInputChange('position', 'Short')}
                    className={`flex-1 px-4 py-2 rounded-md border transition-colors flex items-center justify-center gap-2 ${
                      formData.position === 'Short'
                        ? 'bg-red-100 text-red-700 border-red-400'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                    </svg>
                    SHORT
                  </button>
                </div>
              </div>

              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Ukupan maksimalan gubitak</label>
                <div className="relative">
                  <input
                    type="number"
                    value={formData.maxLoss}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : parseFloat(e.target.value) || '';
                      handleInputChange('maxLoss', value);
                      if (touchedFields.maxLoss) {
                        validateField('maxLoss', value);
                      }
                    }}
                    onBlur={() => {
                      markFieldAsTouched('maxLoss');
                      validateField('maxLoss', formData.maxLoss);
                    }}
                    className={`w-full px-3 py-1.5 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent ${
                      hasError('maxLoss') ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                </div>
                {hasError('maxLoss') && (
                  <p className="text-red-500 text-xs mt-1">{validationErrors.maxLoss}</p>
                )}
              </div>

              
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="closeAtEndOfDay"
                    checked={formData.closeAtEndOfDay}
                    onChange={(e) => handleInputChange('closeAtEndOfDay', e.target.checked)}
                    className="w-4 h-4 text-[#07617D] border-gray-300 rounded focus:ring-[#07617D] focus:ring-2 mt-1"
                  />
                  <div className="ml-3">
                    <label htmlFor="closeAtEndOfDay" className="text-xs font-medium text-gray-700 block">
                      Zatvori poziciju na kraju dana
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      Automatski zatvaranje pozicije na kraju trgovačkog dana
                    </p>
                  </div>
                </div>
              </div>

             
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="buyOnCreation"
                    checked={formData.buyOnCreation}
                    onChange={(e) => handleInputChange('buyOnCreation', e.target.checked)}
                    className="w-4 h-4 text-[#07617D] border-gray-300 rounded focus:ring-[#07617D] focus:ring-2 mt-1"
                  />
                  <div className="ml-3">
                    <label htmlFor="buyOnCreation" className="text-xs font-medium text-gray-700 block">
                      Kupi na kreiranju
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      Automatski otvaranje pozicije prilikom kreiranja taska
                    </p>
                  </div>
                </div>
              </div>

             
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-4 h-4 bg-white border border-[#07617D] rounded-full flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-[#07617D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <label className="ml-2 text-xs font-medium text-gray-700">
                    Ulazna strategija
                  </label>
                </div>
                <div className="relative">
                  <select
                    value={formData.entryStrategy}
                    onChange={(e) => handleInputChange('entryStrategy', e.target.value)}
                    className="w-full px-3 py-1.5 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent bg-white text-gray-600 appearance-none"
                  >
                    <option value="">Podrazumevana ulazna strategija</option>
                    {strategies
                      .filter((strategy) => strategy.name !== "Podrazumevana ulazna strategija")
                      .map((strategy) => (
                        <option key={strategy.id} value={strategy.name} className="text-gray-600">
                          {strategy.name}
                        </option>
                      ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              
              <div>
                <div className="flex items-center mb-2">
                  <svg className="w-4 h-4 text-[#07617D] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <label className="text-xs font-medium text-gray-700">
                    Izlazna strategija
                  </label>
                </div>
              </div>

              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Minimalni profit po ciklusu</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.minProfitPerCycle}
                      onChange={(e) => {
                        const value = e.target.value === '' ? '' : parseFloat(e.target.value) || '';
                        handleInputChange('minProfitPerCycle', value);
                        if (touchedFields.minProfitPerCycle) {
                          validateField('minProfitPerCycle', value);
                        }
                      }}
                      onBlur={() => {
                        markFieldAsTouched('minProfitPerCycle');
                        validateField('minProfitPerCycle', formData.minProfitPerCycle);
                      }}
                      className={`w-full px-3 py-1.5 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent ${
                        hasError('minProfitPerCycle') ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                    </div>
                  </div>
                  {hasError('minProfitPerCycle') && (
                    <p className="text-red-500 text-xs mt-1">{validationErrors.minProfitPerCycle}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Maksimalni gubitak po ciklusu</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.maxLossPerCycle}
                      onChange={(e) => {
                        const value = e.target.value === '' ? '' : parseFloat(e.target.value) || '';
                        handleInputChange('maxLossPerCycle', value);
                        if (touchedFields.maxLossPerCycle) {
                          validateField('maxLossPerCycle', value);
                        }
                      }}
                      onBlur={() => {
                        markFieldAsTouched('maxLossPerCycle');
                        validateField('maxLossPerCycle', formData.maxLossPerCycle);
                      }}
                      className={`w-full px-3 py-1.5 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent ${
                        hasError('maxLossPerCycle') ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                    </div>
                  </div>
                  {hasError('maxLossPerCycle') && (
                    <p className="text-red-500 text-xs mt-1">{validationErrors.maxLossPerCycle}</p>
                  )}
                </div>
              </div>

             
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Veličina trail-a</label>
                <div className="relative">
                  <input
                    type="number"
                    value={formData.trailSize}
                    onChange={(e) => {
                      const value = e.target.value === '' ? '' : parseFloat(e.target.value) || '';
                      handleInputChange('trailSize', value);
                      if (touchedFields.trailSize) {
                        validateField('trailSize', value);
                      }
                    }}
                    onBlur={() => {
                      markFieldAsTouched('trailSize');
                      validateField('trailSize', formData.trailSize);
                    }}
                    className={`w-full px-3 py-1.5 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#07617D] focus:border-transparent ${
                      hasError('trailSize') ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                </div>
                {hasError('trailSize') && (
                  <p className="text-red-500 text-xs mt-1">{validationErrors.trailSize}</p>
                )}
              </div>
            </div>

            
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center -ml-2">
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-gray-600 text-sm">Kreiranje novog taska</span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      resetForm();
                    }}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors duration-200"
                  >
                    Otkaži
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isCreating}
                    className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 flex items-center gap-2 ${
                      isCreating 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-[#07617D] hover:bg-[#054a5f]'
                    } text-white`}
                  >
                    {isCreating && (
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                    {isCreating ? 'Kreiranje...' : 'Kreiraj task'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TaskoviPage() {
  return (
    <AuthGuard>
      <TaskoviPageContent />
    </AuthGuard>
  );
} 
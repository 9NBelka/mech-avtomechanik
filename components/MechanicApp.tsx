
import React, { useState } from 'react';
import { CameraIcon, WrenchIcon, MessageIcon, XIcon, CheckIcon, BoxIcon } from './Icons';
import { JobStatus, ServiceJob } from '../types';

const INITIAL_JOBS: ServiceJob[] = [
  {
    id: '1',
    carModel: 'BMW X5',
    licensePlate: 'CA8876CO',
    clientName: 'Блудов О.А.',
    status: JobStatus.IN_PROGRESS,
    startTime: '12:41',
    photos: [],
    diagnostics: [],
    parts: [
      { id: '1', name: 'Гальмівні колодки (передні)', status: 'ordered' },
      { id: '2', name: 'Мастило 5W-30 (5L)', status: 'in_stock' }
    ]
  }
];

const MechanicApp: React.FC<{ onBack?: () => void, isDemo?: boolean }> = ({ onBack, isDemo }) => {
  const [activeTab, setActiveTab] = useState<'diag' | 'repair' | 'parts'>('diag');
  const [photoView, setPhotoView] = useState<'before' | 'after'>('before');
  const [diagnosticsState, setDiagnosticsState] = useState({
    engine: false,
    belts: true,
    fluids: true,
    steering: true,
    suspension: false,
    brakes: false,
    exhaust: false,
  });

  const toggleDiagnostic = (key: keyof typeof diagnosticsState) => {
    setDiagnosticsState(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={`flex flex-col h-full bg-[#181a1d] text-slate-200 font-sans shadow-inner overflow-hidden relative ${!isDemo ? 'border-x border-slate-800' : ''}`}>
      {/* Top Header - Stats Dashboard */}
      <div className="p-4 pt-6 flex justify-between items-start bg-[#1e2126]/50">
        <div className="space-y-0.5">
          <h3 className="text-[17px] font-bold text-white">Блудов О.А.</h3>
          <p className="text-[9px] text-slate-500 font-black uppercase tracking-[0.2em]">МЕХАНІК</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <span className="block text-[8px] text-slate-500 font-bold uppercase mb-0.5">Нараховано</span>
            <span className="block text-[13px] font-black text-white">12 482</span>
          </div>
          <div className="text-right">
            <span className="block text-[8px] text-slate-500 font-bold uppercase mb-0.5">Сьогодні</span>
            <span className="block text-[13px] font-black text-green-500">+ 1 600</span>
          </div>
          <div className="text-right">
            <span className="block text-[8px] text-slate-500 font-bold uppercase mb-0.5">Можлива ЗП</span>
            <span className="block text-[13px] font-black text-yellow-500">53 846</span>
          </div>
        </div>
      </div>

      {/* Date Selector Overlay Bar */}
      <div className="flex items-center justify-center gap-6 py-3 border-y border-slate-800/40 bg-[#1e2126]/30">
        <button className="text-slate-600 hover:text-slate-400 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <div className="flex items-center bg-orange-500 rounded-lg px-3 py-1.5 gap-2.5 shadow-lg shadow-orange-500/10">
          <span className="bg-white/25 text-white rounded px-2 py-0.5 text-[11px] font-black">1</span>
          <span className="text-[11px] font-black uppercase tracking-wider text-white">Липень</span>
        </div>
        <button className="text-slate-600 hover:text-slate-400 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>

      {/* Main Car Info & Actions */}
      <div className="p-4 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-12 bg-slate-800 rounded-xl overflow-hidden border border-slate-700/50 shadow-inner group relative">
             <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover grayscale-[20%]" alt="Car" />
             <div className="absolute inset-0 bg-blue-600/20 group-hover:bg-transparent transition-colors" />
          </div>
          <div className="flex-1 flex items-center gap-2">
            <div className="bg-white rounded-[4px] flex items-stretch h-9 border border-slate-300 shadow-sm overflow-hidden min-w-[140px]">
              <div className="bg-blue-600 w-3.5 flex flex-col items-center justify-between py-1 px-0.5">
                <div className="w-full h-[3px] bg-yellow-400 rounded-full mt-1"></div>
                <span className="text-[6px] font-black text-white leading-none mb-1">UA</span>
              </div>
              <div className="flex-1 flex items-center justify-center px-2">
                <span className="text-[#1a1c21] font-black tracking-tight text-[18px]">CA8876CO</span>
              </div>
            </div>
            <button className="bg-[#1e2126] hover:bg-slate-800 text-red-500 p-2 rounded-xl border border-slate-800 transition-colors">
              <MessageIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-1.5 bg-[#121419] p-1 rounded-2xl">
          <TabButton active={activeTab === 'diag'} onClick={() => setActiveTab('diag')} label="Діагноз" />
          <TabButton active={activeTab === 'repair'} onClick={() => setActiveTab('repair')} label="Ремонт" />
          <TabButton active={activeTab === 'parts'} onClick={() => setActiveTab('parts')} label="Запчастини" />
        </div>

        {/* Content Area */}
        <div className="flex-1 min-h-[300px]">
          {activeTab === 'diag' && (
            <div className="space-y-1 animate-fadeIn">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">Чек-лист</span>
                <span className="text-[10px] font-black text-green-500">4 / 7 ПЕРЕВІРЕНО</span>
              </div>
              {[
                { key: 'engine', label: 'Двигун' },
                { key: 'belts', label: 'Приводні ремені' },
                { key: 'fluids', label: 'Тех рідини' },
                { key: 'steering', label: 'Рульове' },
                { key: 'suspension', label: 'Ходова' },
                { key: 'brakes', label: 'Гальма' },
                { key: 'exhaust', label: 'Вихлопна' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-3 border-b border-slate-800/30">
                  <span className={`text-[12px] font-black uppercase tracking-[0.05em] transition-colors ${diagnosticsState[item.key as keyof typeof diagnosticsState] ? 'text-white' : 'text-slate-600'}`}>
                    {item.label}
                  </span>
                  <button 
                    onClick={() => toggleDiagnostic(item.key as keyof typeof diagnosticsState)}
                    className={`w-9 h-4.5 rounded-full relative transition-all duration-300 ${diagnosticsState[item.key as keyof typeof diagnosticsState] ? 'bg-green-500' : 'bg-slate-700'}`}
                  >
                    <div className={`absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full transition-all duration-300 shadow-md ${diagnosticsState[item.key as keyof typeof diagnosticsState] ? 'left-[18.5px]' : 'left-0.5'}`} />
                  </button>
                </div>
              ))}
              <div className="mt-4 flex items-center gap-2 justify-center py-2 bg-blue-600/5 rounded-xl border border-blue-500/10">
                 <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                 <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">Синхронізація з MechOrbit...</span>
              </div>
            </div>
          )}

          {activeTab === 'repair' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex gap-2 mb-2">
                <button 
                  onClick={() => setPhotoView('before')}
                  className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg border transition-all ${photoView === 'before' ? 'bg-blue-600/20 text-blue-400 border-blue-500/50' : 'bg-slate-800/50 text-slate-600 border-transparent'}`}
                >
                  ДО РЕМОНТУ
                </button>
                <button 
                  onClick={() => setPhotoView('after')}
                  className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg border transition-all ${photoView === 'after' ? 'bg-green-600/20 text-green-400 border-green-500/50' : 'bg-slate-800/50 text-slate-600 border-transparent'}`}
                >
                  ПІСЛЯ РЕМОНТУ
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="aspect-square bg-slate-800 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center gap-2 group cursor-pointer hover:bg-slate-700/50">
                  <CameraIcon className="w-8 h-8 text-slate-600 group-hover:text-blue-500" />
                  <span className="text-[10px] font-black text-slate-600 uppercase">Зробити фото</span>
                </div>
                {INITIAL_JOBS[0].photos.map((p, i) => (
                   <div key={i} className="aspect-square rounded-xl bg-slate-800 border border-slate-700 overflow-hidden">
                     <img src={p} className="w-full h-full object-cover" />
                   </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'parts' && (
            <div className="space-y-3 animate-fadeIn">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">Складський статус</span>
                <span className="text-[10px] font-black text-orange-500">2 ОДИНИЦІ</span>
              </div>
              {INITIAL_JOBS[0].parts.map(part => (
                <div key={part.id} className="bg-[#1e2126] p-4 rounded-2xl border border-slate-800/50 flex justify-between items-center group hover:border-slate-700 transition-all">
                  <div className="space-y-0.5">
                    <p className="text-[13px] font-black text-slate-200">{part.name}</p>
                    <span className={`text-[9px] font-black uppercase tracking-widest ${part.status === 'in_stock' ? 'text-green-500' : 'text-orange-500'}`}>
                      {part.status === 'in_stock' ? '✓ ВЖЕ НА СКЛАДІ' : '◷ ЗАМОВЛЕНО'}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${part.status === 'in_stock' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'}`}>
                    {part.status === 'in_stock' ? <CheckIcon className="w-4 h-4" /> : <BoxIcon className="w-4 h-4" />}
                  </div>
                </div>
              ))}
              <button className="w-full py-4 border-2 border-dashed border-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:text-slate-400 hover:border-slate-700 transition-all">
                + Додати запчастину до авто
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Controls */}
      <div className="mt-auto p-5 bg-[#181a1d] border-t border-slate-800/50 flex items-center justify-between">
        <button className="w-14 h-14 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-600 border border-red-500/10 flex items-center justify-center transition-all active:scale-90">
          <XIcon className="w-7 h-7" />
        </button>
        <div className="text-5xl font-black text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.1)]">
          0
        </div>
        <button className="w-14 h-14 rounded-full bg-green-500/10 hover:bg-green-500/20 text-green-500 border border-green-500/10 flex items-center justify-center transition-all active:scale-90">
          <CheckIcon className="w-7 h-7" />
        </button>
      </div>

      {/* Demo Back Button */}
      {!isDemo && onBack && (
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 bg-black/40 p-2 rounded-xl text-slate-500 hover:text-white transition-colors"
        >
          ←
        </button>
      )}

      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean, onClick: () => void, label: string }> = ({ active, onClick, label }) => (
  <button 
    onClick={onClick}
    className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:text-slate-300'}`}
  >
    {label}
  </button>
);

export default MechanicApp;

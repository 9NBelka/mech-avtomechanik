
import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import MechanicApp from './components/MechanicApp';
import { AppState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<AppState['currentView']>('landing');

  if (view === 'app') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-0 md:p-8">
        <div className="w-full h-full md:h-[800px] md:max-w-md">
          <MechanicApp onBack={() => setView('landing')} />
        </div>
        <div className="hidden lg:block ml-12 max-w-md">
          <h2 className="text-4xl font-bold mb-4">Демо-версія інтерфейсу</h2>
          <p className="text-slate-400 mb-6">
            Спробуйте як працює MECH на боці механіка: 
            змінюйте статуси, додавайте фото та дивіться, 
            як AI аналізує пошкодження в реальному часі.
          </p>
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
              <span className="text-blue-500 font-bold block mb-1">Крок 1</span>
              <span>Оберіть активне завдання зі списку.</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
              <span className="text-blue-500 font-bold block mb-1">Крок 2</span>
              <span>Зайдіть у вкладку "Фото" та зробіть знімок (потрібен доступ до камери).</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
              <span className="text-blue-500 font-bold block mb-1">Крок 3</span>
              <span>Перевірте вкладку "Діагноз" - там з'явиться опис від ШІ.</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <LandingPage 
        onStartDemo={() => setView('demo-form')} 
        onOpenApp={() => setView('app')}
      />

      {/* Demo Request Modal */}
      {view === 'demo-form' && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl max-w-md w-full relative">
            <button 
              onClick={() => setView('landing')}
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              Закрити
            </button>
            <h2 className="text-2xl font-bold mb-2">Запросити демо</h2>
            <p className="text-slate-400 mb-6 text-sm">Залиште ваші контакти, і ми зв'яжемося для презентації системи MECH для вашого СТО.</p>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Дякуємо! Наш менеджер скоро зв’яжеться з вами.'); setView('landing'); }}>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Ваше Ім'я</label>
                <input required type="text" className="w-full bg-slate-800 border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Олександр" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Телефон</label>
                <input required type="tel" className="w-full bg-slate-800 border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+380" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Назва СТО</label>
                <input required type="text" className="w-full bg-slate-800 border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Elite Service" />
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl mt-4 transition-all">
                Надіслати запит
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default App;

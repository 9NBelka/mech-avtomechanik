
import React from 'react';
import { CameraIcon, WrenchIcon, ChecklistIcon, BoxIcon, CheckIcon } from './Icons';
import MechanicApp from './MechanicApp';

interface LandingPageProps {
  onStartDemo: () => void;
  onOpenApp: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartDemo, onOpenApp }) => {
  return (
    <div className="min-h-screen bg-[#050608] text-slate-100 selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full"></div>
      </div>

      {/* Hero Header Section */}
      <header className="relative pt-24 pb-12 px-6 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 mb-6 group cursor-default">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Екосистема MechOrbit</span>
        </div>
        <h1 className="text-[42px] md:text-[64px] font-[900] mb-4 tracking-[-0.03em] leading-[1.1] text-white">
          <span className="bg-gradient-to-r from-[#4493ff] via-[#8250df] to-[#4493ff] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-flow">
            Мобільний додаток автомеханіка
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-500 font-bold tracking-tight">
          Всі дані з додатку миттєво потрапляють у <a href="https://mechorbit.com/ua" target="_blank" rel="noopener noreferrer" className="text-blue-500 border-b-2 border-blue-500/20 hover:border-blue-500 transition-colors">MechOrbit CRM</a>
        </p>
      </header>

      {/* Main Showcase Section */}
      <main className="relative max-w-7xl mx-auto px-6 lg:px-12 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column: Feature Breakdown */}
          <div className="space-y-12 py-10">
            <FeatureBlock 
              icon={<CameraIcon className="w-7 h-7" />}
              iconBg="bg-blue-600/20 text-blue-400"
              title="📸 Фотофіксація авто"
              desc="Швидка фіксація стану та пошкоджень прямо з мобільного механіка."
              bullets={["фото до / після ремонту", "прив’язка до заявки та клієнта", "менше суперечок із клієнтами"]}
            />
            <FeatureBlock 
              icon={<WrenchIcon className="w-7 h-7" />}
              iconBg="bg-red-600/20 text-red-500"
              title="🧪 Мобільна діагностика"
              desc="Проведення діагностики та фіксація результатів безпосередньо в боксі."
              bullets={["результати одразу в системі", "збереження історії авто", "жодних втрат даних"]}
            />
            <FeatureBlock 
              icon={<ChecklistIcon className="w-7 h-7" />}
              iconBg="bg-green-600/20 text-green-500"
              title="🔧 Управління роботами"
              desc="Повний контроль ходу робіт по кожному автомобілю."
              bullets={["оновлення статусів завдань", "видно, що в роботі, а що очікує", "менше дзвінків і уточнень"]}
            />
            <FeatureBlock 
              icon={<BoxIcon className="w-7 h-7" />}
              iconBg="bg-orange-600/20 text-orange-400"
              title="🔩 Наявність та статус запчастин"
              desc="Запчастини замовляються під авто, а їх статус завжди актуальний."
              bullets={["видно, що замовлено і що на складі", "менше простоїв через очікування", "порядок замість хаосу"]}
            />
            
            <div className="pt-6 flex flex-wrap gap-4">
              <button 
                onClick={onStartDemo}
                className="bg-blue-600 hover:bg-blue-700 text-white font-black py-4.5 px-10 rounded-2xl transition-all shadow-xl shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                Запросити демо
              </button>
              <a 
                href="https://mechorbit.com/ua" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#121419] hover:bg-slate-800 text-slate-300 font-bold py-4.5 px-10 rounded-2xl border border-slate-800/50 transition-all flex items-center gap-3"
              >
                Більше про MechOrbit
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7M5 12h16"/></svg>
              </a>
            </div>
          </div>

          {/* Right Column: High-Fidelity App Showcase */}
          <div className="relative z-10 sticky top-24">
            <div className="relative mx-auto w-full max-w-[340px] group">
              <div className="absolute -inset-1.5 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-[3.5rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative h-[680px] bg-[#0c0d10] rounded-[3.5rem] p-3 shadow-2xl border-[10px] border-[#1a1c22]">
                <div className="h-full rounded-[2.6rem] overflow-hidden border border-white/5">
                  <MechanicApp isDemo={true} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Ecosystem Sync Section */}
      <section className="bg-[#0c0d10] border-y border-slate-900 py-32 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 space-y-8">
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              Ваше СТО в одній <br /><span className="text-blue-500">хмарній екосистемі</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Мобільний додаток — це «очі та руки» вашого бізнесу. Дані автоматично синхронізуються з основною платформою MechOrbit, дозволяючи керувати фінансами, клієнтами та аналітикою з будь-якої точки світу.
            </p>
            <div className="flex flex-col gap-4">
               <div className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-2xl border border-slate-800/50">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center shrink-0">
                    <CheckIcon className="w-5 h-5 text-blue-500" />
                  </div>
                  <p className="font-bold text-slate-300">Автоматичний розрахунок зарплати за фактом робіт</p>
               </div>
               <div className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-2xl border border-slate-800/50">
                  <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center shrink-0">
                    <CheckIcon className="w-5 h-5 text-purple-500" />
                  </div>
                  <p className="font-bold text-slate-300">Миттєве списання запчастин зі складу</p>
               </div>
            </div>
          </div>
          <div className="flex-1 relative">
             <div className="aspect-square w-full max-w-md mx-auto bg-gradient-to-br from-blue-600/10 to-transparent rounded-full flex items-center justify-center border border-blue-500/10 p-12">
                <div className="relative w-full h-full bg-slate-900/40 rounded-full border border-slate-800/50 flex flex-col items-center justify-center p-8 text-center">
                   <img src="https://mechorbit.com/favicon.ico" className="w-16 h-16 mb-6 grayscale opacity-50" alt="MechOrbit" onError={(e) => e.currentTarget.style.display='none'} />
                   <h3 className="text-2xl font-black text-white mb-2 tracking-tighter">MechOrbit</h3>
                   <p className="text-[10px] font-black uppercase text-blue-500 tracking-[0.3em] mb-4">Core Platform</p>
                   <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-2 bg-blue-600 text-white text-[10px] font-black rounded-full shadow-lg shadow-blue-600/20">LIVE SYNC</div>
                   <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent my-4"></div>
                   <a href="https://mechorbit.com/ua" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white text-xs font-bold transition-colors">Перейти до платформи →</a>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Owner Benefits Section */}
      <section className="bg-[#050608] py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Результат для власника СТО</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Процеси під повним контролем MechOrbit</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Прозора робота команди",
              "Менше конфліктів із клієнтами",
              "Повний контроль процесів",
              "Всі дані автоматично в CRM"
            ].map((benefit, i) => (
              <div key={i} className="bg-slate-900/40 border border-slate-800/50 p-6 rounded-2xl flex flex-col items-center text-center group hover:bg-blue-600/5 transition-colors">
                <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <CheckIcon className="w-6 h-6 text-blue-500" />
                </div>
                <p className="font-bold text-slate-200">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fact Section */}
      <footer className="bg-[#050608] py-24 px-6 border-t border-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-black mb-14 text-slate-200 uppercase tracking-tight">
            MECH — коли автосервіс працює за фактами, а не на словах.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <StatBlock value="100%" label="Прозорість" />
            <StatBlock value="< 5 хв" label="Оформлення" />
            <StatBlock value="0" label="Втрат даних" />
            <StatBlock value="+30%" label="ККД Механіка" />
          </div>
          <div className="mt-20 flex flex-col items-center gap-6">
            <button onClick={onStartDemo} className="bg-white text-black font-black py-4 px-12 rounded-2xl hover:bg-slate-200 transition-all shadow-xl shadow-white/5">
              Запросити демо
            </button>
            <a href="https://mechorbit.com/ua" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-blue-500 text-xs font-bold transition-colors">
              © 2024 MechOrbit Ecosystem. Всі права захищені.
            </a>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes gradient-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-flow {
          background-size: 200% auto;
          animation: gradient-flow 6s linear infinite;
        }
      `}</style>
    </div>
  );
};

const FeatureBlock: React.FC<{ icon: React.ReactNode, iconBg: string, title: string, desc: string, bullets: string[] }> = ({ icon, iconBg, title, desc, bullets }) => (
  <div className="flex gap-8 items-start group">
    <div className={`shrink-0 w-16 h-16 rounded-[22px] ${iconBg} flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] shadow-xl`}>
      {icon}
    </div>
    <div className="pt-1">
      <h3 className="text-[22px] font-black mb-1.5 text-white group-hover:text-blue-400 transition-colors tracking-tight">{title}</h3>
      <p className="text-slate-400 text-[16px] font-medium leading-relaxed max-w-sm mb-3">{desc}</p>
      <ul className="space-y-1.5">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-center gap-2 text-[13px] font-bold text-slate-600 group-hover:text-slate-500">
            <div className="w-1 h-1 bg-blue-500 rounded-full" />
            {b}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const StatBlock: React.FC<{ value: string, label: string }> = ({ value, label }) => (
  <div className="space-y-1">
    <div className="text-[36px] font-[900] text-blue-500 tracking-tighter">{value}</div>
    <div className="text-[10px] font-black uppercase text-slate-600 tracking-[0.2em]">{label}</div>
  </div>
);

export default LandingPage;

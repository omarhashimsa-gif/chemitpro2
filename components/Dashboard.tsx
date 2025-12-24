
import React from 'react';
import { Language, Translation, ViewState } from '../types';

interface Props {
  lang: Language;
  t: Translation;
  setView: (v: ViewState) => void;
}

const Dashboard: React.FC<Props> = ({ lang, t, setView }) => {
  const cards = [
    { id: 'tab', icon: 'fa-table-cells', title: 'Library', desc: 'Atomic Repository', view: 'table', color: 'bg-red-500' },
    { id: 'lab', icon: 'fa-flask', title: 'Simulation', desc: '3D Lab Environment', view: 'lab', color: 'bg-emerald-500' },
    { id: 'bal', icon: 'fa-calculator', title: 'Balancer', desc: 'Neural Equation Solver', view: 'balancer', color: 'bg-cyan-500' },
    { id: 'for', icon: 'fa-users-viewfinder', title: 'Forum', desc: 'Community Feed', view: 'forum', color: 'bg-purple-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12 animate-fade-up">
      <header className="mb-24 text-center md:text-start">
         <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
            <span className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse"></span>
            <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">System Operational</span>
         </div>
         <h2 className="text-5xl md:text-[6rem] font-black text-white uppercase tracking-tighter mb-4 leading-none">DASHBOARD</h2>
         <p className="text-sm text-slate-600 font-black uppercase tracking-[0.8em] opacity-60">Chemical Research OS</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((card) => (
          <div 
            key={card.id}
            onClick={() => setView(card.view as ViewState)}
            className="group glass-blur p-10 rounded-[3.5rem] border-white/5 bg-white/[0.005] hover:bg-white/[0.02] transition-all cursor-pointer relative overflow-hidden flex flex-col items-center justify-center text-center aspect-square"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-10 ${card.color}`}></div>
            <div className={`w-24 h-24 rounded-[2.5rem] ${card.color} text-white flex items-center justify-center shadow-xl mb-10 group-hover:scale-110 transition-transform`}>
              <i className={`fa-solid ${card.icon} text-4xl`}></i>
            </div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">{card.title}</h3>
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;

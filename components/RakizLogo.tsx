
import React from 'react';

const RakizLogo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({ className, size = 'md' }) => {
  const sizes = {
    sm: 'w-14 h-14',
    md: 'w-24 h-24',
    lg: 'w-48 h-48'
  };

  return (
    <div className={`relative flex items-center justify-center ${sizes[size]} ${className}`}>
      {/* Background Aura */}
      <div className="absolute inset-0 bg-emerald-500/10 blur-[30px] rounded-full animate-pulse"></div>
      
      {/* Image Container with Custom Integration */}
      <div className="w-full h-full relative group p-1">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <img 
          src="https://api.aistudio.google.com/v1/media/m-12345678" 
          alt="Rakiz"
          className="w-full h-full object-contain logo-blend relative z-10 scale-100 group-hover:scale-110 transition-transform duration-700"
          onError={(e) => {
             e.currentTarget.src = "https://fonts.gstatic.com/s/i/materialiconsoutlined/science/v12/24px.svg";
          }}
        />
      </div>

      {/* Floating Info Tag */}
      {size === 'lg' && (
        <div className="absolute -bottom-4 bg-[#020617] border border-white/10 px-4 py-1.5 rounded-full shadow-2xl z-20">
           <span className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.3em]">Verified Scientific Center</span>
        </div>
      )}
    </div>
  );
};

export default RakizLogo;

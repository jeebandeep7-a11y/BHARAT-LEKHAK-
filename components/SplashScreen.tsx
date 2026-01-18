
import React, { useEffect, useState } from 'react';
import { Logo } from '../constants';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [stage, setStage] = useState<'initial' | 'spinning' | 'revealed' | 'exit'>('initial');

  useEffect(() => {
    const timer1 = setTimeout(() => setStage('spinning'), 100);
    const timer2 = setTimeout(() => setStage('revealed'), 1200);
    const timer3 = setTimeout(() => setStage('exit'), 3000);
    const timer4 = setTimeout(onFinish, 3700);
    
    return () => {
      [timer1, timer2, timer3, timer4].forEach(clearTimeout);
    };
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fdfdfd] transition-all duration-1000 ${stage === 'exit' ? 'opacity-0 scale-105 blur-md' : 'opacity-100'}`}>
      {/* 3D Scene */}
      <div className="relative perspective-[1500px]">
        <div 
          className={`transform-gpu transition-all duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
            stage === 'initial' ? 'rotate-x-[90deg] scale-0 opacity-0' : 
            stage === 'spinning' ? 'rotate-x-0 rotate-y-[360deg] scale-125 opacity-100' :
            stage === 'revealed' ? 'rotate-y-0 scale-100 opacity-100' :
            'scale-150 opacity-0'
          }`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <Logo size={140} />
          
          {/* Virtual Ground Shadow */}
          <div className={`absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 h-6 bg-black/5 blur-2xl rounded-[100%] transition-all duration-1000 ${stage === 'revealed' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
        </div>
      </div>

      {/* Brand Text Reveal */}
      <div className="mt-20 overflow-hidden relative h-24 flex flex-col items-center">
        <div className={`transition-all duration-1000 ease-out ${stage === 'revealed' ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <h1 className="text-5xl font-bold font-serif tracking-tight text-slate-900">
            BHARAT <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">LEKHAK</span>
          </h1>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-8 bg-slate-200"></div>
            <p className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">
              Where Stories Begin
            </p>
            <div className="h-px w-8 bg-slate-200"></div>
          </div>
        </div>
      </div>

      {/* Bottom Loading Progress */}
      <div className="absolute bottom-16 w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-orange-500 via-white to-green-600 transition-all duration-[3000ms] ease-linear"
          style={{ width: stage === 'exit' ? '100%' : '0%' }}
        ></div>
      </div>

      <style>{`
        .perspective-1500 { perspective: 1500px; }
        @keyframes logo-float {
          0%, 100% { transform: translateY(0px) rotateY(0deg); }
          50% { transform: translateY(-15px) rotateY(5deg); }
        }
        .animate-float {
          animation: logo-float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;

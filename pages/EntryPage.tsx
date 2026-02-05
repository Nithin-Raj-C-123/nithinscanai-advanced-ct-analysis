
import React, { useState } from 'react';
import { 
  Stethoscope, ArrowRight, ShieldAlert, Building2, Stethoscope as DoctorIcon, 
  Users, Sparkles, Mail, Phone, ShieldCheck, Activity, Zap
} from 'lucide-react';

const PortalCard = ({ id, icon, title, description, onSelect, delay }: any) => (
  <button 
    onClick={() => onSelect(id)}
    style={{ animationDelay: delay }}
    className="group relative p-8 rounded-[40px] border-2 border-white/5 bg-white/5 backdrop-blur-3xl transition-all duration-700 hover:scale-[1.05] hover:bg-white/10 hover:border-indigo-500/50 flex flex-col items-center text-center animate-in fade-in zoom-in"
  >
    <div className="mb-6 p-6 rounded-[24px] bg-black/40 border border-white/10 transition-all duration-700 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] group-hover:rotate-6 text-indigo-400 group-hover:text-white">
      {React.cloneElement(icon, { size: 40 })}
    </div>
    <h3 className="text-xl font-black italic uppercase tracking-tighter text-white mb-3">{title}</h3>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed max-w-[180px]">{description}</p>
    
    <div className="mt-8 flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-indigo-400 opacity-0 group-hover:opacity-100 transition-all duration-500">
      Initialize Terminal <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
    </div>
  </button>
);

export default function EntryPage({ onEntry }: { onEntry: () => void }) {
  const [isExiting, setIsExiting] = useState(false);
  
  const handlePortalSelect = (portal: string) => {
    setIsExiting(true);
    setTimeout(() => {
      onEntry();
      window.location.hash = `/login/${portal}`;
    }, 1000);
  };

  return (
    <div className={`fixed inset-0 z-[2000] bg-black flex flex-col items-center justify-center overflow-hidden transition-all duration-1000 ease-in-out ${isExiting ? 'opacity-0 scale-110 blur-3xl' : 'opacity-100 scale-100'}`}>
      
      {/* Neural Network Pulse Background */}
      <div className="neural-bg"></div>
      
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/40 rounded-full blur-[180px] animate-[pulse_10s_infinite]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/40 rounded-full blur-[220px] animate-[pulse_15s_infinite]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(99,102,241,0.1)_50%,transparent_100%)] bg-[size:100%_12px] animate-scan opacity-40"></div>
      </div>

      {/* Branding - Bottom Left (maynooo) - Glitch Animated & More Visible */}
      <div className="absolute bottom-12 left-12 z-10 hidden lg:block select-none pointer-events-none animate-glitch-maynooo">
        <h2 className="text-[12rem] font-black italic uppercase tracking-[0.5em] text-white leading-none opacity-20">maynooo</h2>
      </div>

      {/* Identity Bar - Top Left */}
      <div className="absolute top-12 left-12 z-20 animate-in slide-in-from-left-20 fade-in duration-1000">
        <div className="flex items-center gap-4 group">
          <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:rotate-12 transition-transform shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            <Stethoscope size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-black italic text-white uppercase tracking-tighter">NithinScan<span className="text-indigo-500">AI</span></h1>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-0.5">Thoracic Diagnostic Ecosystem</p>
          </div>
        </div>
      </div>

      {/* Developer Credits - Top Right */}
      <div className="absolute top-12 right-12 text-right z-20 group animate-in slide-in-from-right-20 fade-in duration-1000">
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[1em] text-indigo-500/80 animate-pulse">Lead Architect</p>
            <p className="text-4xl lg:text-5xl font-black text-white italic tracking-tighter uppercase drop-shadow-[0_0_25px_rgba(99,102,241,0.8)] group-hover:drop-shadow-[0_0_45px_rgba(99,102,241,1)] transition-all duration-500">
              Nithin Raj C
            </p>
          </div>
          <div className="space-y-2 opacity-60 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center justify-end gap-3 text-white/90">
               <span className="text-sm font-bold lowercase tracking-widest hover:text-indigo-400 transition-colors cursor-pointer">rajcnithin963@gmail.com</span>
               <Mail size={16} className="text-indigo-400" />
            </div>
            <div className="flex items-center justify-end gap-3 text-white/90">
               <span className="text-lg font-black tracking-[0.3em]">8660591572</span>
               <Phone size={16} className="text-indigo-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Command Center UI */}
      <div className="relative z-10 flex flex-col items-center space-y-10 max-w-7xl px-4 text-center animate-entrance-cinematic">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 px-8 py-3 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-indigo-400 text-[11px] font-black uppercase tracking-[0.6em] mb-4 backdrop-blur-xl shadow-[0_0_30px_rgba(99,102,241,0.25)]">
            <Sparkles size={16} className="animate-spin-slow" /> Evolution V4.2 Platform Active
          </div>
          
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl lg:text-[1.85rem] font-black italic tracking-tighter uppercase leading-[1.2] max-w-2xl mx-auto animate-shimmer-hero">
              Advanced AI-powered CT analysis for thoracic oncology.
            </h2>
            <p className="text-white/70 font-black italic uppercase tracking-[0.6em] text-[8px] md:text-[9px] drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] animate-pulse">
              Precision diagnostics meets rapid clinical reasoning.
            </p>
          </div>
          
          <div className="flex items-center justify-center gap-6 opacity-30">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-white to-white/10"></div>
            <p className="text-slate-400 font-bold italic uppercase tracking-[0.4em] text-[9px]">Select Institutional Terminal Node</p>
            <div className="h-px w-32 bg-gradient-to-l from-transparent via-white to-white/10"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full pt-2 max-w-[70rem]">
          <PortalCard 
            id="admin" 
            icon={<ShieldAlert />} 
            title="Admin Hub" 
            description="Details, Research, Regulatory oversight & node provisioning."
            delay="0.1s"
            onSelect={handlePortalSelect}
          />
          <PortalCard 
            id="clinic" 
            icon={<Building2 />} 
            title="Clinic Lab" 
            description="Diagnostic ingest station & patient provisioning."
            delay="0.2s"
            onSelect={handlePortalSelect}
          />
          <PortalCard 
            id="doctor" 
            icon={<DoctorIcon />} 
            title="MD Review" 
            description="Specialist analysis, validation & final reports."
            delay="0.3s"
            onSelect={handlePortalSelect}
          />
          <PortalCard 
            id="patient" 
            icon={<Users />} 
            title="Patient Desk" 
            description="Secure record access, payments & history review."
            delay="0.4s"
            onSelect={handlePortalSelect}
          />
        </div>

        <div className="flex gap-16 text-[10px] font-black uppercase tracking-[0.8em] text-white/15 pt-16 border-t border-white/10 w-full justify-center">
           <div className="flex items-center gap-2 hover:text-white/40 transition-colors"><ShieldCheck size={14}/> Secure AES-4096</div>
           <div className="flex items-center gap-2 hover:text-white/40 transition-colors"><Activity size={14}/> Clinical AI Node</div>
           <div className="flex items-center gap-2 hover:text-white/40 transition-colors"><Zap size={14}/> Bio-Verification</div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(100%); } }
        .animate-scan { animation: scan 6s linear infinite; }
      `}} />
    </div>
  );
}


import React from 'react';
import { 
  Shield, 
  Cpu, 
  BarChart3, 
  Zap, 
  CheckCircle2,
  FileSearch,
  Users,
  ChevronRight,
  Stethoscope,
  Activity,
  Microscope
} from 'lucide-react';
// Fix: use star import and destructuring for react-router-dom to resolve "no exported member" errors
import * as ReactRouterDOM from 'react-router-dom';

const { Link } = ReactRouterDOM as any;

const FeatureCard = ({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: string }) => (
  <div 
    style={{ animationDelay: delay }}
    className="p-8 rounded-[40px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-2xl transition-all hover:-translate-y-2 group animate-in fade-in slide-in-from-bottom-10 fill-mode-forwards"
  >
    <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
      {icon}
    </div>
    <h3 className="text-2xl font-black mb-3 italic uppercase tracking-tight">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{description}</p>
  </div>
);

export default function LandingPage() {
  return (
    <div className="overflow-hidden page-enter">
      {/* Animated Hero Section */}
      <section className="relative pt-24 pb-40 px-4">
        {/* Dynamic Medical Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 dark:opacity-20">
             <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[150px] animate-breath"></div>
             <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-600 rounded-full blur-[180px] animate-breath" style={{ animationDelay: '2s' }}></div>
          </div>
          
          {/* Floating Lung/Medical Icons */}
          <div className="absolute top-40 left-20 text-indigo-500/20 animate-float-medical">
            <Activity size={120} strokeWidth={1} />
          </div>
          <div className="absolute bottom-40 right-20 text-blue-500/20 animate-float-medical" style={{ animationDelay: '3s' }}>
            <Microscope size={140} strokeWidth={1} />
          </div>
          <div className="absolute top-1/2 left-1/3 text-indigo-400/10 animate-dna">
            <Stethoscope size={100} strokeWidth={0.5} />
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-[1.2] text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-xs font-black uppercase tracking-widest animate-bounce-slow">
              <Zap size={16} className="text-yellow-500" />
              Next-Gen Medical Imaging Hub
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black tracking-tighter mb-6 leading-[0.9] italic animate-in fade-in slide-in-from-left-20 duration-1000">
              Early Detection <br />
              <span className="text-indigo-600 drop-shadow-[0_0_15px_rgba(79,70,229,0.3)]">Saves Lives.</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed italic animate-in fade-in slide-in-from-left-20 duration-1000 delay-200">
              Advanced AI-powered CT analysis for thoracic oncology. Precision diagnostics meets rapid clinical reasoning.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-400">
               <Link to="/login/patient" className="w-full sm:w-auto px-12 py-6 bg-indigo-600 text-white rounded-[28px] font-black uppercase tracking-widest text-xs shadow-[0_20px_50px_rgba(79,70,229,0.3)] flex items-center justify-center gap-4 hover:scale-105 hover:bg-indigo-700 active:scale-95 transition-all group">
                 Launch Secure Portal <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
               </Link>
               <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 bg-slate-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="doctor" />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 bg-indigo-600 text-white flex items-center justify-center text-[10px] font-black">
                    +2k
                  </div>
               </div>
            </div>
            
            <div className="pt-10 flex flex-wrap items-center justify-center lg:justify-start gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 animate-in fade-in duration-1000 delay-700">
               <div className="flex items-center gap-2 group cursor-default"><CheckCircle2 size={18} className="text-green-500 group-hover:animate-heartbeat" /> HIPAA Secure</div>
               <div className="flex items-center gap-2 group cursor-default"><CheckCircle2 size={18} className="text-green-500 group-hover:animate-heartbeat" /> ISO Certified</div>
               <div className="flex items-center gap-2 group cursor-default"><CheckCircle2 size={18} className="text-green-500 group-hover:animate-heartbeat" /> 98.4% Accuracy</div>
            </div>
          </div>
          
          <div className="flex-1 relative animate-in fade-in slide-in-from-right-20 duration-1000">
            {/* The "Floating Dashboard" look */}
            <div className="relative z-10 rounded-[60px] overflow-hidden border-[12px] border-white dark:border-slate-800 shadow-[0_50px_100px_rgba(0,0,0,0.1)] group transition-all duration-700 hover:rotate-2">
              <img 
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" 
                alt="AI Analysis Demo" 
                className="w-full h-auto transition-transform duration-1000 group-hover:scale-110"
              />
              {/* Overlay scanning line simulation */}
              <div className="absolute inset-0 bg-indigo-600/5 pointer-events-none"></div>
              <div className="scan-beam"></div>
              
              {/* Floating diagnostic bubbles */}
              <div className="absolute top-10 left-10 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl animate-breath">
                <p className="text-[10px] font-black uppercase text-indigo-600">AI Confidence</p>
                <p className="text-2xl font-black">99.2%</p>
              </div>
              <div className="absolute bottom-10 right-10 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl animate-breath" style={{ animationDelay: '1.5s' }}>
                <Activity size={24} className="text-red-500 mb-1" />
                <p className="text-[10px] font-black uppercase text-slate-500">Live Vitals</p>
              </div>
            </div>
            
            {/* Background blobs for depth */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px] animate-breath"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] animate-breath delay-1000"></div>
          </div>
        </div>
      </section>

      {/* Feature Grid with Staggered Animations */}
      <section className="py-32 bg-slate-50 dark:bg-slate-950 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4 animate-in fade-in slide-in-from-bottom-10">
            <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter">Precision Pipeline</h2>
            <div className="h-1.5 w-24 bg-indigo-600 mx-auto rounded-full"></div>
            <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium italic">Our platform streamlines the entire workflow from scan to surgical planning.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <FeatureCard 
              delay="0.1s"
              icon={<Cpu />}
              title="CNN Engine"
              description="Proprietary deep learning models trained on millions of clinical chest CT slices for pixel-perfect detection."
            />
            <FeatureCard 
              delay="0.2s"
              icon={<BarChart3 />}
              title="Volumetric AI"
              description="Automatically calculate tumor volume and track progression with automated RECIST-aligned reporting."
            />
            <FeatureCard 
              delay="0.3s"
              icon={<Shield />}
              title="Encryption Vault"
              description="Share findings securely with multidisciplinary teams while maintaining military-grade patient anonymity."
            />
             <FeatureCard 
              delay="0.4s"
              icon={<FileSearch />}
              title="Instant Briefing"
              description="Generate comprehensive, printable PDF reports with AI-suggested findings and clinical interpretations."
            />
             <FeatureCard 
              delay="0.5s"
              icon={<Users />}
              title="Team Protocol"
              description="Toggle between original slices, automated segmentations, and AI-driven thermal heatmaps."
            />
             <FeatureCard 
              delay="0.6s"
              icon={<CheckCircle2 />}
              title="DICOM Sync"
              description="Strictly adheres to global medical data standards including DICOM v3 and HL7 interoperability."
            />
          </div>
        </div>
      </section>
      
      {/* Decorative Final Section */}
      <section className="py-20 bg-indigo-600 text-white text-center relative overflow-hidden group">
         <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff20_1px,transparent_1px)] [background-size:40px_40px]"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scan opacity-10"></div>
         </div>
         
         <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h3 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-8 group-hover:scale-105 transition-transform duration-700">Ready to secure your diagnostics?</h3>
            <Link to="/login/patient" className="inline-flex items-center gap-4 px-12 py-6 bg-white text-indigo-600 rounded-[30px] font-black uppercase text-sm tracking-[0.2em] shadow-2xl hover:bg-slate-50 hover:px-16 transition-all">
              Initialize System <Activity size={20} className="animate-heartbeat" />
            </Link>
         </div>
      </section>
    </div>
  );
}

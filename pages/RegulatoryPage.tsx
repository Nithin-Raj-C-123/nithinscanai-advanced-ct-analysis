
import React from 'react';
import { 
  ShieldCheck, 
  History, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle2, 
  Rocket, 
  FileText, 
  Globe2, 
  Binary, 
  Cpu, 
  Zap,
  TrendingDown,
  Activity,
  Award,
  Lock,
  Workflow
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const driftData = [
  { time: 'T-10', expected: 0.98, actual: 0.98 },
  { time: 'T-9', expected: 0.98, actual: 0.978 },
  { time: 'T-8', expected: 0.98, actual: 0.975 },
  { time: 'T-7', expected: 0.98, actual: 0.982 },
  { time: 'T-6', expected: 0.98, actual: 0.97 },
  { time: 'T-5', expected: 0.98, actual: 0.965 },
  { time: 'T-4', expected: 0.98, actual: 0.94 }, // DRIFT START
  { time: 'T-3', expected: 0.98, actual: 0.92 },
  { time: 'T-2', expected: 0.98, actual: 0.95 }, // RE-CALIBRATION
  { time: 'T-1', expected: 0.98, actual: 0.975 },
  { time: 'Now', expected: 0.98, actual: 0.981 }
];

const complianceRoadmap = [
  { standard: 'FDA 21 CFR Part 820', status: 'Certified', date: 'Oct 2023', icon: <Award className="text-green-500" /> },
  { standard: 'CE Marking (EU MDR)', status: 'In-Progress', date: 'Expected Q2 2024', icon: <Globe2 className="text-blue-500" /> },
  { standard: 'CDSCO Class C (India)', status: 'Certified', date: 'Dec 2023', icon: <Zap className="text-orange-500" /> },
  { standard: 'ISO 13485:2016', status: 'Certified', date: 'Aug 2023', icon: <Lock className="text-green-500" /> }
];

export default function RegulatoryPage({ darkMode }: { darkMode: boolean }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-16">
        <h1 className="text-5xl font-black mb-4 tracking-tighter uppercase italic">Regulatory & Governance</h1>
        <p className="text-xl text-slate-500 font-medium italic">Ensuring clinical safety and model integrity at enterprise scale.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
        {/* AI Model Lifecycle Monitor */}
        <div className={`lg:col-span-8 p-10 rounded-[40px] border ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} shadow-sm`}>
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <div>
                 <h3 className="text-2xl font-black tracking-tighter uppercase italic flex items-center gap-3">
                   <Workflow className="text-indigo-600" />
                   AI Model Lifecycle
                 </h3>
                 <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Active Model: ThoraxNet v4.2.1-stable</p>
              </div>
              <div className="flex gap-4">
                 <div className="px-5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Last Retrain</p>
                    <p className="text-xs font-black">12 Dec 2023</p>
                 </div>
                 <div className="px-5 py-2.5 rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-800 text-green-600">
                    <p className="text-[9px] font-black uppercase tracking-widest mb-1">Status</p>
                    <p className="text-xs font-black">STABLE</p>
                 </div>
              </div>
           </div>

           <div className="mb-10">
              <div className="flex items-center justify-between mb-6">
                 <h4 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                    <TrendingDown className="text-orange-500" size={16} />
                    Performance Drift Detection
                 </h4>
                 <span className="text-[10px] font-black text-slate-400 uppercase">Input: Real-world Clinical Data</span>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={driftData}>
                      <defs>
                        <linearGradient id="driftFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#1e293b' : '#f1f5f9'} />
                      <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis domain={[0.8, 1.0]} hide />
                      <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
                      <Area type="monotone" dataKey="actual" stroke="#ef4444" strokeWidth={3} fill="url(#driftFill)" />
                      <Line type="monotone" dataKey="expected" stroke="#4f46e5" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                   </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/20 flex gap-4">
                 <AlertCircle className="text-orange-600 shrink-0" size={24} />
                 <div>
                    <p className="text-[10px] font-black uppercase text-orange-600 tracking-widest mb-1">Alert: Concept Drift</p>
                    <p className="text-xs font-bold italic leading-relaxed">Detected variance in scanner vendor noise patterns at T-4. Auto-calibration applied at T-2.</p>
                 </div>
              </div>
              <div className="p-6 rounded-3xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/20 flex gap-4">
                 <RefreshCw className="text-indigo-600 shrink-0" size={24} />
                 <div>
                    <p className="text-[10px] font-black uppercase text-indigo-600 tracking-widest mb-1">Next Retrain Window</p>
                    <p className="text-xs font-black">01 Feb 2024 (Scheduled)</p>
                    <div className="mt-2 w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                       <div className="h-full bg-indigo-600 w-3/4"></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Regulatory Roadmap */}
        <div className={`lg:col-span-4 p-10 rounded-[40px] border ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} shadow-sm`}>
           <h3 className="text-2xl font-black tracking-tighter uppercase italic flex items-center gap-3 mb-10">
              <ShieldCheck className="text-indigo-600" />
              Compliance Status
           </h3>
           <div className="space-y-8">
              {complianceRoadmap.map((item, idx) => (
                 <div key={idx} className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-100 dark:border-slate-700 transition-transform group-hover:scale-110">
                       {item.icon}
                    </div>
                    <div>
                       <p className="text-sm font-black italic">{item.standard}</p>
                       <div className="flex items-center gap-2 mt-1">
                          <span className={`text-[9px] font-black uppercase tracking-widest ${item.status === 'Certified' ? 'text-green-600' : 'text-blue-600'}`}>
                             {item.status}
                          </span>
                          <span className="text-[10px] text-slate-400">•</span>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{item.date}</span>
                       </div>
                    </div>
                 </div>
              ))}
           </div>

           <div className="mt-16 pt-10 border-t border-slate-100 dark:border-slate-800 space-y-6">
              <div className="flex items-center gap-4">
                 <Lock className="text-indigo-600" size={20} />
                 <p className="text-[10px] font-black uppercase tracking-widest">Post-Market Surveillance</p>
              </div>
              <p className="text-xs font-bold italic text-slate-500 leading-relaxed">
                 NithinScanAI strictly adheres to SaMD (Software as a Medical Device) IMDRF frameworks, ensuring continuous monitoring and safety reporting.
              </p>
              <button className="w-full py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] transition-transform">
                 Download Audit Dossier
              </button>
           </div>
        </div>
      </div>

      {/* Validation Pipeline Steps */}
      <div className={`p-10 rounded-[40px] border ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} mb-16`}>
         <h3 className="text-3xl font-black mb-12 tracking-tighter uppercase italic flex items-center gap-4">
           <Binary className="text-indigo-600" />
           Clinical Validation Pipeline
         </h3>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Data Anonymization', desc: 'DICOM header scrubbing and PI removal.', icon: <Lock /> },
              { step: '02', title: 'Ground Truth Verification', desc: 'Triple-blind radiologist annotation.', icon: <CheckCircle2 /> },
              { step: '03', title: 'Adversarial Testing', desc: 'Edge case simulation (artifacts, low-dose).', icon: <Zap /> },
              { step: '04', title: 'Clinical Trial Sync', desc: 'Real-world prospective validation.', icon: <Rocket /> }
            ].map((s, i) => (
              <div key={i} className="relative p-8 rounded-[32px] bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-700">
                 <span className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center font-black text-indigo-600 text-sm">{s.step}</span>
                 <div className="text-indigo-600 mb-6">{s.icon}</div>
                 <h4 className="text-sm font-black uppercase tracking-tighter italic mb-3">{s.title}</h4>
                 <p className="text-xs font-bold text-slate-500 italic leading-relaxed">{s.desc}</p>
              </div>
            ))}
         </div>
      </div>

      <div className="text-center">
         <div className="inline-flex items-center gap-3 px-6 py-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 rounded-full border border-indigo-100 dark:border-indigo-800 mb-8">
            <Activity size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest">SaMD Risk Category: Class III (PMA Pipeline)</span>
         </div>
         <p className="text-xs text-slate-400 font-bold italic">Managed under ISO 14971 Risk Management Framework.</p>
      </div>
    </div>
  );
}

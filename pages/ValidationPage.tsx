
import React from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  AreaChart,
  Area
} from 'recharts';
import { 
  Database, 
  Cpu, 
  CheckCircle, 
  Target,
  FlaskConical,
  Binary,
  Layers
} from 'lucide-react';

const rocData = [
  { fpr: 0.0, tpr: 0.0 },
  { fpr: 0.01, tpr: 0.82 },
  { fpr: 0.05, tpr: 0.94 },
  { fpr: 0.1, tpr: 0.97 },
  { fpr: 0.2, tpr: 0.98 },
  { fpr: 0.4, tpr: 0.99 },
  { fpr: 0.6, tpr: 0.995 },
  { fpr: 0.8, tpr: 0.999 },
  { fpr: 1.0, tpr: 1.0 }
];

const ablationData = [
  { name: 'Full Model', accuracy: 98.4, f1: 97.8 },
  { name: 'No Segmentation', accuracy: 84.2, f1: 81.5 },
  { name: 'No Normalization', accuracy: 89.5, f1: 86.2 },
  { name: 'No 3D Context', accuracy: 91.8, f1: 89.4 }
];

const datasetStats = [
  { label: 'Total Slices', val: '1.2M+', icon: <Database /> },
  { label: 'Validation Fold', val: '10-Fold CV', icon: <FlaskConical /> },
  { label: 'Scanner Vendors', val: '4 Major', icon: <Cpu /> },
  { label: 'Manual Labels', val: '80K+', icon: <CheckCircle /> }
];

export default function ValidationPage({ darkMode }: { darkMode: boolean }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="mb-16">
        <h1 className="text-5xl font-black mb-4 tracking-tighter uppercase italic">Model Validation</h1>
        <p className="text-xl text-slate-500 font-medium italic">Academic-grade performance benchmarking and transparency reporting.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {datasetStats.map((stat, i) => (
          <div key={i} className={`p-8 rounded-[40px] border ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} shadow-sm transition-all hover:scale-105 group`}>
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">{stat.icon}</div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
            <p className="text-3xl font-black mt-2 tracking-tight">{stat.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        <div className={`lg:col-span-7 p-10 rounded-[40px] border ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-2xl font-black tracking-tighter uppercase italic flex items-center gap-3"><Target className="text-indigo-600" /> Receiver Operating Characteristic</h3>
              <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">AUC: 0.992</p>
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={rocData}>
                <defs>
                  <linearGradient id="colorTpr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1e293b' : '#f1f5f9'} />
                <XAxis dataKey="fpr" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={10} />
                <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="tpr" stroke="#4f46e5" strokeWidth={5} fillOpacity={1} fill="url(#colorTpr)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`lg:col-span-5 p-10 rounded-[40px] border ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
           <h3 className="text-2xl font-black tracking-tighter uppercase italic flex items-center gap-3 mb-10"><Binary className="text-indigo-600" /> Metric Matrix</h3>
           <div className="space-y-6">
              {[
                { label: 'Precision (PPV)', val: '98.2%', desc: 'Probability of correct positive match' },
                { label: 'Recall (Sensitivity)', val: '97.4%', desc: 'Detection of actual cancer cases' },
                { label: 'F1-Score', val: '97.8%', desc: 'Harmonic mean of precision & recall' },
                { label: 'Specificity', val: '99.1%', desc: 'Exclusion of healthy cases' }
              ].map((m, i) => (
                <div key={i} className="flex items-center justify-between p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 transition-colors">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{m.label}</p>
                    <p className="text-xs font-bold italic text-slate-600 dark:text-slate-400">{m.desc}</p>
                  </div>
                  <span className="text-3xl font-black text-indigo-600">{m.val}</span>
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className={`p-10 rounded-[40px] border ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} mb-16`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <h3 className="text-2xl font-black tracking-tighter uppercase italic flex items-center gap-3"><Layers className="text-indigo-600" /> Ablation Study</h3>
        </div>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ablationData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#1e293b' : '#f1f5f9'} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight="bold" />
              <YAxis domain={[70, 100]} stroke="#94a3b8" fontSize={10} />
              <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '20px', border: 'none' }} />
              <Bar dataKey="accuracy" fill="#4f46e5" radius={[10, 10, 0, 0]} barSize={40} />
              <Bar dataKey="f1" fill="#818cf8" radius={[10, 10, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

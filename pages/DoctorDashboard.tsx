
import React, { useState, useEffect } from 'react';
import { reportService } from '../services/reportService';
import { authService } from '../services/authService';
import { MedicalReport, AnalysisStatus, RiskLevel, User, UserRole } from '../types';
import { useAuth } from '../App';
// Added Zap to the imports
import { ClipboardCheck, FileText, CheckCircle, XCircle, RefreshCw, MessageSquare, Trash2, Eye, Search, User as UserIcon, Activity, Siren, Zap } from 'lucide-react';
// Fix: use star import and destructuring for react-router-dom to resolve "no exported member" errors
import * as ReactRouterDOM from 'react-router-dom';

const { Link } = ReactRouterDOM as any;

export default function DoctorDashboard({ darkMode }: { darkMode: boolean }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'queue' | 'history'>('queue');
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [historyReports, setHistoryReports] = useState<MedicalReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(null);
  const [remarks, setRemarks] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [registeredPatients, setRegisteredPatients] = useState<User[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<User | null>(null);

  useEffect(() => {
    loadReports();
    setRegisteredPatients(authService.getUsers().filter(u => u.role === UserRole.PATIENT));
  }, []);

  const loadReports = () => {
    const all = reportService.getReports();
    setReports(all.filter(r => r.status === AnalysisStatus.AWAITING_REVIEW));
    setHistoryReports(all.filter(r => r.status !== AnalysisStatus.AWAITING_REVIEW));
  };

  const handleAction = (status: AnalysisStatus) => {
    if (!selectedReport) return;
    
    if (status === AnalysisStatus.CONFIRMED && !selectedPatient) {
      alert('Error: Please search and select a registered patient to link this report to before approving.');
      return;
    }

    let finalStatus = status;
    if (status === AnalysisStatus.CONFIRMED) {
      finalStatus = AnalysisStatus.APPROVED_PAYMENT_PENDING;
    }

    const updatedReport = { ...selectedReport };
    if (selectedPatient) {
      updatedReport.patientUsername = selectedPatient.username;
      updatedReport.patientId = selectedPatient.username;
    }
    updatedReport.doctorName = user?.fullName || 'Dr. Nithin';
    updatedReport.approvalTime = new Date().toLocaleString();

    reportService.updateStatus(selectedReport.id, finalStatus, remarks, updatedReport.patientUsername);
    setSelectedReport(null);
    setSelectedPatient(null);
    setSearchQuery('');
    setRemarks('');
    loadReports();
  };

  const deleteReport = (id: string) => {
    if (confirm('Are you sure you want to delete this clinical record?')) {
      reportService.deleteReport(id);
      loadReports();
    }
  };

  const filteredPatientList = registeredPatients.filter(p => 
    p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 page-enter">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 stagger-children">
        <div className="space-y-2">
          <h1 className="text-5xl font-black uppercase italic tracking-tighter drop-shadow-sm">Physician Console</h1>
          <p className="text-slate-500 font-bold italic text-xl flex items-center gap-3">
             <Activity className="text-indigo-600 animate-heartbeat" size={24} /> 
             Institutional Node: {user?.fullName}
          </p>
        </div>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-2 rounded-[28px] border border-slate-200 dark:border-slate-700 shadow-inner">
           <button onClick={() => setActiveTab('queue')} className={`px-8 py-3.5 rounded-[22px] text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'queue' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>Review Queue ({reports.length})</button>
           <button onClick={() => setActiveTab('history')} className={`px-8 py-3.5 rounded-[22px] text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>Patient Registry</button>
        </div>
      </div>

      {activeTab === 'queue' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className={`p-10 rounded-[50px] border-2 overflow-hidden flex flex-col animate-in slide-in-from-left-10 duration-700 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-2xl'} lg:col-span-4`}>
            <div className="p-10 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 backdrop-blur-md">
              <h3 className="text-[12px] font-black uppercase tracking-[0.2em] flex items-center gap-3 italic">
                <ClipboardCheck className="text-indigo-600 animate-breath" size={20} /> Worklist Real-Time
              </h3>
            </div>
            <div className="flex-1 overflow-y-auto max-h-[650px] divide-y divide-slate-50 dark:divide-slate-800 stagger-children">
              {reports.length === 0 ? (
                <div className="p-32 text-center text-slate-300 font-black uppercase tracking-widest text-[10px] italic opacity-40">Station Status: Clear</div>
              ) : (
                reports.map(report => (
                  <div 
                    key={report.id} 
                    onClick={() => { setSelectedReport(report); setSelectedPatient(null); setSearchQuery(''); }}
                    className={`p-8 cursor-pointer transition-all hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 border-l-4 ${selectedReport?.id === report.id ? 'bg-indigo-50/80 dark:bg-indigo-900/20 border-indigo-600' : 'border-transparent'}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <p className="font-black text-lg tracking-tight uppercase italic">{report.patientName}</p>
                      <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest animate-breath ${report.risk === RiskLevel.HIGH ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'}`}>
                        {report.risk} Priority
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <span className="font-mono text-indigo-600">{report.id}</span>
                      <span className="flex items-center gap-1.5"><Activity size={12}/> {report.scanDate}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="lg:col-span-8">
             {selectedReport ? (
               <div className={`p-12 rounded-[50px] border-2 animate-in zoom-in-95 duration-500 stagger-children ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-[0_50px_100px_rgba(0,0,0,0.1)]'}`}>
                  <div className="flex justify-between items-start mb-10 pb-8 border-b border-slate-50 dark:border-slate-800">
                    <div className="space-y-1">
                      <h2 className="text-4xl font-black uppercase tracking-tighter italic flex items-center gap-4">
                        <FileText className="text-indigo-600 animate-breath" size={36} /> Analysis Dossier
                      </h2>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Patient: {selectedReport.patientName} • Ingest Node 4</p>
                    </div>
                    <Link to={`/report/${selectedReport.id}`} className="px-8 py-3 bg-slate-50 dark:bg-slate-800 border-2 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all shadow-sm flex items-center gap-2">Exploration Terminal <Eye size={14}/></Link>
                  </div>

                  <div className="mb-12 p-8 bg-slate-50/50 dark:bg-slate-800/50 rounded-[40px] border-2 border-slate-100 dark:border-slate-800 group transition-all hover:border-indigo-100">
                     <div className="flex items-center justify-between mb-6">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                           <UserIcon size={16} className="text-indigo-600" /> 1. Link Institutional Identity
                        </label>
                        {selectedPatient && <span className="text-[10px] font-black uppercase text-green-600 flex items-center gap-2 px-4 py-1.5 bg-green-50 rounded-full animate-breath"><CheckCircle size={14}/> {selectedPatient.fullName} Securely Linked</span>}
                     </div>
                     <div className="relative mb-4">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input 
                           type="text" 
                           placeholder="Search Global Patient Registry..."
                           value={searchQuery}
                           onChange={(e) => setSearchQuery(e.target.value)}
                           className={`w-full pl-16 pr-8 py-5 rounded-[28px] border-2 text-sm font-black italic focus:ring-8 focus:ring-indigo-500/10 transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-inner'}`}
                        />
                     </div>
                     {searchQuery && !selectedPatient && (
                        <div className="max-h-60 overflow-y-auto border-2 rounded-[32px] bg-white dark:bg-slate-900 divide-y divide-slate-50 shadow-2xl animate-in fade-in slide-in-from-top-4">
                           {filteredPatientList.map(p => (
                              <button 
                                 key={p.username}
                                 onClick={() => { setSelectedPatient(p); setSearchQuery(p.fullName); }}
                                 className="w-full text-left px-8 py-5 hover:bg-indigo-50 text-xs font-black flex justify-between items-center transition-colors group"
                              >
                                 <span className="group-hover:text-indigo-600 transition-colors">{p.fullName}</span>
                                 <span className="text-[10px] text-slate-400 font-mono bg-slate-50 px-3 py-1 rounded-lg">UID: {p.username}</span>
                              </button>
                           ))}
                           {filteredPatientList.length === 0 && <p className="p-8 text-center text-[10px] text-slate-400 italic font-black uppercase tracking-widest">No matching registry found.</p>}
                        </div>
                     )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
                     <div className="space-y-6">
                        <div className="p-8 rounded-[40px] bg-slate-50 dark:bg-slate-800 border-2 border-transparent hover:border-indigo-100 transition-all group">
                           <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest flex items-center gap-2"><Zap size={14} className="text-indigo-600"/> AI Synthesis Engine</p>
                           <p className="text-sm font-bold italic leading-relaxed text-slate-600 dark:text-slate-300">"{selectedReport.findings}"</p>
                        </div>
                        <div className="p-8 rounded-[40px] bg-slate-950 text-white border-2 border-indigo-500/20 group hover:scale-105 transition-transform">
                           <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">Malignancy Prob.</p>
                           <p className={`text-6xl font-black italic tracking-tighter ${selectedReport.prob > 70 ? 'text-red-500' : 'text-green-500'}`}>{selectedReport.prob}%</p>
                        </div>
                     </div>
                     <div className="rounded-[40px] overflow-hidden border-4 border-slate-100 dark:border-slate-800 relative group">
                        <img src={selectedReport.imageUrl} alt="Scan" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                        <div className="scan-beam"></div>
                        <div className="absolute inset-0 bg-indigo-600/5 group-hover:opacity-0 transition-opacity"></div>
                     </div>
                  </div>

                  <div className="mb-12">
                     <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4 block px-4">2. Physician Verdict & Clinical Observations</label>
                     <textarea 
                      value={remarks}
                      onChange={e => setRemarks(e.target.value)}
                      placeholder="Enter detailed observation signature..."
                      className={`w-full p-8 rounded-[40px] border-2 text-sm font-black italic resize-none focus:ring-8 focus:ring-indigo-500/10 outline-none transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100'}`}
                      rows={4}
                     />
                  </div>

                  <div className="flex flex-wrap gap-6">
                    <button onClick={() => handleAction(AnalysisStatus.REJECTED)} className="flex-1 py-6 bg-red-50 text-red-600 border-2 border-red-100 rounded-3xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 hover:bg-red-100 transition-all active:scale-95"><XCircle size={22} /> Reject</button>
                    <button onClick={() => handleAction(AnalysisStatus.NEEDS_RESCAN)} className="flex-1 py-6 bg-orange-50 text-orange-600 border-2 border-orange-100 rounded-3xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 hover:bg-orange-100 transition-all active:scale-95"><RefreshCw size={22} /> Rescan</button>
                    <button onClick={() => handleAction(AnalysisStatus.CONFIRMED)} className="flex-[2] py-6 bg-indigo-600 text-white rounded-3xl font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-indigo-600/30 flex items-center justify-center gap-4 hover:scale-[1.03] hover:bg-indigo-700 transition-all active:scale-95">
                      <CheckCircle size={22} /> Finalize & Transmit Finding
                    </button>
                  </div>
               </div>
             ) : (
               <div className={`h-full min-h-[600px] flex flex-col items-center justify-center rounded-[60px] border-[6px] border-dashed animate-in fade-in duration-700 stagger-children ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="relative mb-10">
                    <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-10 animate-breath"></div>
                    <MessageSquare className="text-slate-300 relative" size={80} strokeWidth={1} />
                  </div>
                  <p className="text-xl font-black text-slate-400 uppercase tracking-[0.4em] italic text-center max-w-sm">Station Hub Idle. <br/> Select Patient Dossier to Begin.</p>
                  <div className="mt-12 flex gap-4">
                     {[1,2,3].map(i => (
                       <div key={i} className="w-3 h-3 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}></div>
                     ))}
                  </div>
               </div>
             )}
          </div>
        </div>
      ) : (
        <div className={`rounded-[50px] border-2 overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-700 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100 shadow-2xl'}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[11px] font-black uppercase tracking-widest text-slate-400 border-b-2 border-slate-50 dark:border-slate-800">
                  <th className="px-10 py-8">Patient Entity</th>
                  <th className="px-10 py-8">Study Reference</th>
                  <th className="px-10 py-8">Temporal Stamp</th>
                  <th className="px-10 py-8 text-center">Inference Status</th>
                  <th className="px-10 py-8 text-center">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {historyReports.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-10 py-40 text-center text-slate-300 font-black italic uppercase tracking-[0.4em]">Historical Registry Empty</td>
                  </tr>
                ) : (
                  historyReports.map(report => (
                    <tr key={report.id} className="hover:bg-indigo-50/20 dark:hover:bg-indigo-900/10 transition-all group">
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-5">
                           <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                              <UserIcon size={24}/>
                           </div>
                           <div>
                             <p className="font-black text-base uppercase italic tracking-tight group-hover:text-indigo-600 transition-colors">{report.patientName}</p>
                             <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Ref: {report.patientId}</p>
                           </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                         <p className="font-mono text-xs text-indigo-600 font-black tracking-widest">{report.id}</p>
                         <p className="text-[9px] font-black text-slate-300 uppercase mt-1">Institutional Study</p>
                      </td>
                      <td className="px-10 py-8">
                         <p className="text-xs font-black italic text-slate-600 dark:text-slate-400">{report.scanDate}</p>
                         <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5">Ingested</p>
                      </td>
                      <td className="px-10 py-8 text-center">
                        <span className={`px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-sm animate-breath ${report.status === AnalysisStatus.PAYMENT_COMPLETED ? 'bg-green-600 text-white' : 'bg-indigo-600 text-white'}`}>
                          {report.status}
                        </span>
                      </td>
                      <td className="px-10 py-8">
                         <div className="flex justify-center gap-4">
                           <Link to={`/report/${report.id}`} className="p-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent hover:border-indigo-100 rounded-2xl text-slate-400 hover:text-indigo-600 hover:shadow-lg transition-all active:scale-90"><Eye size={20} /></Link>
                           <button onClick={() => deleteReport(report.id)} className="p-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent hover:border-red-100 rounded-2xl text-slate-400 hover:text-red-500 hover:shadow-lg transition-all active:scale-90"><Trash2 size={20} /></button>
                         </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

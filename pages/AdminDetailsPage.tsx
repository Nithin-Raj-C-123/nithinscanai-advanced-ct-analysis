
import React, { useState, useEffect } from 'react';
import { reportService } from '../services/reportService';
import { authService } from '../services/authService';
import { User, UserRole, MedicalReport, AnalysisStatus } from '../types';
import { useAuth } from '../App';
import { 
  Building2, Stethoscope, Users, Eye, LayoutGrid, 
  ArrowRight, ShieldCheck, CheckCircle, XCircle, TrendingUp, 
  CreditCard, Clock, Calendar, ShieldAlert, FileText, Send,
  BarChart3, UserCheck, Activity, RefreshCw, ChevronDown, ChevronUp,
  PackageCheck, AlertTriangle
} from 'lucide-react';
import * as ReactRouterDOM from 'react-router-dom';

const { Link } = ReactRouterDOM as any;

const PatientReportHistory = ({ reports }: { reports: MedicalReport[] }) => {
  if (reports.length === 0) return <p className="text-[10px] font-bold italic opacity-40 p-4 themed-text">No study data ingested.</p>;

  return (
    <div className="space-y-3 mt-4 animate-in slide-in-from-top-2 duration-300">
      <p className="text-[9px] font-black uppercase tracking-widest text-indigo-500 px-2">Clinical Archive (Report View)</p>
      {reports.map(r => (
        <div key={r.id} className={`p-4 rounded-2xl border flex items-center justify-between group transition-all hover:border-indigo-500 themed-surface`}>
          <div className="flex items-center gap-4">
            <div className={`p-2 rounded-lg ${r.status === AnalysisStatus.PAYMENT_COMPLETED ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
              <FileText size={14} />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-tight themed-text">{r.id}</p>
              <p className="text-[9px] themed-muted font-bold">{r.scanDate}</p>
            </div>
          </div>
          <Link to={`/report/${r.id}`} className="px-4 py-2 themed-accent rounded-xl text-[9px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            Open Report
          </Link>
        </div>
      ))}
    </div>
  );
};

export default function AdminDetailsPage({ darkMode }: { darkMode?: boolean }) {
  const [activeSubTab, setActiveSubTab] = useState<UserRole>(UserRole.CLINIC);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  useEffect(() => {
    setAllUsers(authService.getUsers());
    setReports(reportService.getReports());
  }, []);

  const getDoctorStats = (doctorName: string) => {
    const dReports = reports.filter(r => r.doctorName === doctorName);
    // Approved and Sent to Patient (Waiting for payment or paid)
    const approvedAndSent = dReports.filter(r => 
      r.status === AnalysisStatus.APPROVED_PAYMENT_PENDING || 
      r.status === AnalysisStatus.PAYMENT_COMPLETED
    ).length;
    // Rejected reports
    const rejected = dReports.filter(r => r.status === AnalysisStatus.REJECTED).length;
    // Number of files sent to patient (Equivalent to approved count in this system)
    const filesSent = approvedAndSent;
    
    return { approvedAndSent, rejected, filesSent };
  };

  const getPatientStats = (username: string) => {
    const patientReports = reports.filter(r => r.patientUsername === username);
    const totalPaid = patientReports.reduce((sum, r) => r.paymentStatus === 'PAID' ? sum + r.paymentAmount : sum, 0);
    return { reports: patientReports, totalPaid };
  };

  const calculateTotalInstitutionalRevenue = () => {
    return reports.reduce((sum, r) => r.paymentStatus === 'PAID' ? sum + r.paymentAmount : sum, 0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pb-32">
      <div className="mb-12">
        <h1 className="text-5xl font-black mb-4 uppercase italic tracking-tighter themed-text">System Analytics</h1>
        <p className="themed-muted font-bold italic text-lg flex items-center gap-3">
          <Activity className="text-indigo-600" size={24} />
          Cross-institutional oversight and diagnostic performance metrics.
        </p>
      </div>

      <div className="flex themed-surface p-2 mb-12 w-fit">
        <button onClick={() => setActiveSubTab(UserRole.CLINIC)} className={`px-10 py-4 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${activeSubTab === UserRole.CLINIC ? 'themed-accent shadow-xl' : 'themed-muted hover:themed-text'}`}>
          <Building2 size={18}/> Clinics
        </button>
        <button onClick={() => setActiveSubTab(UserRole.DOCTOR)} className={`px-10 py-4 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${activeSubTab === UserRole.DOCTOR ? 'themed-accent shadow-xl' : 'themed-muted hover:themed-text'}`}>
          <Stethoscope size={18}/> Physicians
        </button>
        <button onClick={() => setActiveSubTab(UserRole.PATIENT)} className={`px-10 py-4 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${activeSubTab === UserRole.PATIENT ? 'themed-accent shadow-xl' : 'themed-muted hover:themed-text'}`}>
          <Users size={18}/> Patient Logs
        </button>
      </div>

      {activeSubTab === UserRole.DOCTOR && (
        <div className="grid grid-cols-1 gap-8">
           {allUsers.filter(u => u.role === UserRole.DOCTOR).map(u => {
              const stats = getDoctorStats(u.fullName);
              return (
                 <div key={u.username} className={`p-10 themed-surface transition-all hover:scale-[1.01]`}>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b themed-border pb-8 gap-6">
                       <div className="flex items-center gap-6">
                          <div className="w-16 h-16 themed-surface flex items-center justify-center themed-text shadow-inner"><Stethoscope size={32}/></div>
                          <div>
                             <h2 className="text-2xl font-black uppercase tracking-tighter italic themed-text">{u.fullName}</h2>
                             <p className="text-[11px] font-black themed-muted uppercase tracking-[0.2em]">{u.specialty || 'Radiologist Specialist'}</p>
                          </div>
                       </div>
                       <div className="flex flex-wrap gap-12 text-center bg-black/5 p-8 rounded-[2rem] border themed-border">
                          <div>
                             <p className="text-[10px] font-black text-indigo-600 uppercase mb-2 tracking-widest">Approved & Sent</p>
                             <p className="text-4xl font-black italic tracking-tighter text-indigo-600">{stats.approvedAndSent}</p>
                          </div>
                          <div className="border-x themed-border px-12">
                             <p className="text-[10px] font-black text-red-600 uppercase mb-2 tracking-widest">Rejected</p>
                             <p className="text-4xl font-black italic tracking-tighter text-red-600">{stats.rejected}</p>
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-slate-500 uppercase mb-2 tracking-widest">Files Sent</p>
                             <p className="text-4xl font-black italic tracking-tighter themed-text">{stats.filesSent}</p>
                          </div>
                       </div>
                    </div>
                 </div>
              );
           })}
           {allUsers.filter(u => u.role === UserRole.DOCTOR).length === 0 && (
             <p className="text-center py-20 text-slate-400 font-black uppercase tracking-widest italic">No physicians found in registry.</p>
           )}
        </div>
      )}

      {activeSubTab === UserRole.PATIENT && (
        <div className="space-y-10">
           <div className={`p-10 themed-surface flex items-center justify-between`}>
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 bg-green-600 text-white rounded-[1rem] flex items-center justify-center shadow-lg"><TrendingUp size={32} /></div>
                 <div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter italic themed-text">Total Institutional Revenue</h2>
                    <p className="text-[10px] font-black themed-muted uppercase tracking-widest mt-1">Sum of all Patient diagnostic fees (Paid)</p>
                 </div>
              </div>
              <div className="text-right">
                 <p className="text-6xl font-black italic tracking-tighter text-green-600">₹{calculateTotalInstitutionalRevenue()}</p>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allUsers.filter(u => u.role === UserRole.PATIENT).map(u => {
                 const stats = getPatientStats(u.username);
                 const isExpanded = expandedPatient === u.username;
                 return (
                    <div key={u.username} className={`p-8 themed-surface flex flex-col transition-all duration-500 ${isExpanded ? 'scale-105 z-20' : 'hover:translate-y-[-8px]'}`}>
                       <div className="flex items-center gap-5 mb-8">
                          <div className="w-14 h-14 themed-accent flex items-center justify-center text-white shadow-sm"><Users size={28}/></div>
                          <div>
                             <h3 className="text-xl font-black uppercase tracking-tighter italic themed-text">{u.fullName}</h3>
                             <p className="text-[10px] font-black themed-muted uppercase tracking-widest mt-0.5">UID: {u.username}</p>
                          </div>
                       </div>
                       
                       <div className="flex-1 space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                             <div className="p-4 bg-black/5 rounded-[1rem] border themed-border">
                                <p className="text-[8px] font-black uppercase themed-muted mb-1">Studies</p>
                                <p className="text-2xl font-black themed-text">{stats.reports.length}</p>
                             </div>
                             <div className="p-4 bg-black/5 rounded-[1rem] border themed-border">
                                <p className="text-[8px] font-black uppercase themed-muted mb-1">Paid</p>
                                <p className="text-2xl font-black text-green-600">₹{stats.totalPaid}</p>
                             </div>
                          </div>
                          
                          {isExpanded && <PatientReportHistory reports={stats.reports} />}
                       </div>
                       
                       <button onClick={() => setExpandedPatient(isExpanded ? null : u.username)} className={`mt-8 w-full py-4 rounded-[1rem] font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-3 transition-all ${isExpanded ? 'themed-accent shadow-xl' : 'bg-black/5 themed-text'}`}>
                          {isExpanded ? <>Hide Study History <ChevronUp size={14}/></> : <>Report View & Metrics <ChevronDown size={14}/></>}
                       </button>
                    </div>
                 );
              })}
           </div>
        </div>
      )}

      {activeSubTab === UserRole.CLINIC && (
        <div className="grid grid-cols-1 gap-8">
           {allUsers.filter(u => u.role === UserRole.CLINIC).map(u => {
              const count = reports.filter(r => r.clinicName === u.fullName).length;
              return (
                 <div key={u.username} className={`p-10 themed-surface transition-all hover:scale-[1.01]`}>
                    <div className="flex justify-between items-center">
                       <div className="flex items-center gap-6">
                          <div className="w-16 h-16 themed-surface flex items-center justify-center themed-text"><Building2 size={32}/></div>
                          <div>
                             <h2 className="text-2xl font-black uppercase tracking-tighter italic themed-text">{u.fullName}</h2>
                             <p className="text-[11px] font-black themed-muted uppercase tracking-widest">{u.address || 'Central Ingest Hub'}</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] font-black themed-muted uppercase mb-1 tracking-widest">Aggregate Ingests</p>
                          <p className="text-5xl font-black italic tracking-tighter text-indigo-600">{count}</p>
                       </div>
                    </div>
                 </div>
              );
           })}
        </div>
      )}
    </div>
  );
}

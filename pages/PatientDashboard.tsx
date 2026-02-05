
import React, { useState, useEffect } from 'react';
import { reportService } from '../services/reportService';
import { MedicalReport, AnalysisStatus } from '../types';
import { useAuth } from '../App';
import { CreditCard, Lock, Eye, CheckCircle, Smartphone, Smartphone as GPay, Download, Printer, ExternalLink, ShieldAlert, ShieldCheck } from 'lucide-react';
// Fix: use star import and destructuring for react-router-dom to resolve "no exported member" errors
import * as ReactRouterDOM from 'react-router-dom';

const { Link } = ReactRouterDOM as any;

const PaymentModal = ({ isOpen, onClose, onSucess, amount }: { isOpen: boolean, onClose: () => void, onSucess: () => void, amount: number }) => {
  const [method, setMethod] = useState<'phonepe' | 'gpay' | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handlePay = () => {
    if (password === '1234') {
      onSucess();
    } else {
      setError('Invalid payment password.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-md bg-white rounded-[40px] p-10 text-slate-900 shadow-2xl">
        <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-8">Secure Gateway</h2>
        <p className="text-xs font-bold text-slate-500 mb-6 uppercase tracking-widest">Amount to Pay: ₹{amount}</p>
        
        <div className="space-y-4 mb-10">
          <button 
            onClick={() => setMethod('phonepe')}
            className={`w-full p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${method === 'phonepe' ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-xl flex items-center justify-center"><Smartphone size={20} /></div>
              <span className="font-black uppercase text-xs tracking-widest">PhonePe</span>
            </div>
            {method === 'phonepe' && <CheckCircle className="text-indigo-600" size={18} />}
          </button>
          
          <button 
            onClick={() => setMethod('gpay')}
            className={`w-full p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${method === 'gpay' ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 text-white rounded-xl flex items-center justify-center"><GPay size={20} /></div>
              <span className="font-black uppercase text-xs tracking-widest">Google Pay</span>
            </div>
            {method === 'gpay' && <CheckCircle className="text-indigo-600" size={18} />}
          </button>
        </div>

        {method && (
          <div className="space-y-4 mb-10 animate-in slide-in-from-top-4 duration-300">
            <input 
              type="password" 
              placeholder="Enter Payment Pin (1234)" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full p-4 rounded-2xl border-2 border-indigo-100 text-sm font-black focus:border-indigo-600 outline-none"
            />
            {error && <p className="text-[10px] font-black text-red-500 uppercase px-2">{error}</p>}
          </div>
        )}

        <div className="flex gap-4">
          <button onClick={onClose} className="flex-1 py-4 text-xs font-black uppercase text-slate-400">Cancel</button>
          <button 
            disabled={!method || password.length < 4}
            onClick={handlePay}
            className={`flex-[2] py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition-all ${(!method || password.length < 4) ? 'bg-slate-100 text-slate-400' : 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20'}`}
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default function PatientDashboard({ darkMode }: { darkMode: boolean }) {
  const { user } = useAuth();
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [payModal, setPayModal] = useState<{ open: boolean, reportId: string }>({ open: false, reportId: '' });

  useEffect(() => {
    if (user) {
      setReports(reportService.getReportsByPatient(user.username));
    }
  }, [user]);

  const handlePaymentSuccess = () => {
    reportService.completePayment(payModal.reportId);
    setReports(reports.map(r => r.id === payModal.reportId ? { ...r, paymentStatus: 'PAID', status: AnalysisStatus.PAYMENT_COMPLETED } : r));
    setPayModal({ open: false, reportId: '' });
    alert('Payment Successful. Report Unlocked.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <PaymentModal 
        isOpen={payModal.open} 
        onClose={() => setPayModal({ open: false, reportId: '' })} 
        onSucess={handlePaymentSuccess} 
        amount={500} 
      />

      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black mb-2 uppercase italic tracking-tighter">My Medical Records</h1>
          <p className="text-slate-500 font-medium italic">Patient Identity: {user?.fullName}</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 px-6 py-3 rounded-2xl border border-green-100 dark:border-green-800 flex items-center gap-3">
          <CheckCircle className="text-green-600" size={20} />
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Kyc Verified</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {reports.length === 0 ? (
          <div className={`p-20 text-center rounded-[40px] border-4 border-dashed ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <p className="text-slate-400 font-black uppercase tracking-widest text-xs italic">No clinical records found in repository.</p>
          </div>
        ) : (
          reports.map(report => (
            <div key={report.id} className={`p-8 rounded-[40px] border flex flex-col md:flex-row items-center justify-between gap-10 transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm hover:shadow-xl'}`}>
               <div className="flex items-center gap-8">
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 ${report.paymentStatus === 'PAID' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                     {report.paymentStatus === 'PAID' ? <CheckCircle size={32} /> : <Lock size={32} />}
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tighter italic mb-1">{report.clinicName} Analysis</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Report ID: {report.id} • Date: {report.scanDate}</p>
                    <div className="flex gap-3">
                       <span className={`px-4 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest border ${report.status === AnalysisStatus.PAYMENT_COMPLETED ? 'bg-green-100 text-green-600 border-green-200' : 'bg-orange-100 text-orange-600 border-orange-200'}`}>
                         {report.status}
                       </span>
                    </div>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                 {report.status === AnalysisStatus.APPROVED_PAYMENT_PENDING ? (
                    <button 
                      onClick={() => setPayModal({ open: true, reportId: report.id })}
                      className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-indigo-600/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
                    >
                      <CreditCard size={18} /> Pay ₹500 to View
                    </button>
                 ) : report.paymentStatus === 'PAID' ? (
                    <>
                      <Link to={`/report/${report.id}?prob=${report.prob}&risk=${report.risk}`} className="w-full sm:w-auto px-10 py-5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 hover:bg-slate-200">
                        <Eye size={18} /> View Findings
                      </Link>
                      <div className="flex gap-2">
                        <button className="p-5 bg-slate-50 dark:bg-slate-800 border rounded-2xl text-slate-400 hover:text-indigo-600"><Download size={20} /></button>
                        <button className="p-5 bg-slate-50 dark:bg-slate-800 border rounded-2xl text-slate-400 hover:text-indigo-600"><Printer size={20} /></button>
                      </div>
                    </>
                 ) : (
                    <div className="flex items-center gap-2 text-slate-400">
                      <ShieldAlert size={18} />
                      <p className="text-[10px] font-black uppercase tracking-widest">Locked for Clinical Review</p>
                    </div>
                 )}
               </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-20 p-10 rounded-[40px] bg-slate-950 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 p-10 opacity-10"><ShieldCheck size={120} /></div>
         <h4 className="text-xl font-black uppercase tracking-tighter italic mb-4">Institutional Assurance</h4>
         <p className="max-w-xl text-xs font-medium italic text-slate-400 leading-relaxed mb-8">
           Your medical data is encrypted with AES-256 bit protocols. Report access is strictly restricted to designated clinic operators, verified radiologists, and authenticated patients.
         </p>
         <button className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Download Privacy Policy</button>
      </div>
    </div>
  );
}

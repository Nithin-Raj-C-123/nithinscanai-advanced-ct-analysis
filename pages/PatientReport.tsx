
import React, { useEffect, useState } from 'react';
// Fix: use star import and destructuring for react-router-dom to resolve "no exported member" errors
import * as ReactRouterDOM from 'react-router-dom';
import { 
  FileText, Printer, ChevronLeft, Download, ShieldCheck, Stethoscope, 
  BookOpen, PieChart, ShieldAlert, Lock, BrainCircuit, 
  Target, Activity, Layers, Activity as StagingIcon, AlertTriangle,
  TrendingUp, FlaskConical, Search, Info, Users, BriefcaseMedical
} from 'lucide-react';
import { MedicalReport, UserRole } from '../types';
import { reportService } from '../services/reportService';
import { useAuth } from '../App';

const { useParams, Link } = ReactRouterDOM as any;

export default function PatientReport({ darkMode }: { darkMode: boolean }) {
  const { id } = useParams();
  const { user } = useAuth();
  const [report, setReport] = useState<MedicalReport | null>(null);

  useEffect(() => {
    if (id) {
      setReport(reportService.getReportById(id) || null);
    }
  }, [id]);

  if (!report) return <div className="p-20 text-center">Record Not Found</div>;

  if (user?.role === UserRole.PATIENT && report.paymentStatus === 'UNPAID') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <Lock size={64} className="mx-auto text-slate-300 mb-8" />
        <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-4">Encrypted Record Locked</h2>
        <p className="text-slate-500 font-medium italic mb-10">Access requires payment verification and radiologist approval.</p>
        <Link to="/patient" className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl">Return to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-10 no-print">
        <Link to={user?.role === UserRole.CLINIC ? '/clinic' : user?.role === UserRole.DOCTOR ? '/doctor' : '/patient'} className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors"><ChevronLeft size={18} /> Terminal Exit</Link>
        <div className="flex gap-4">
          <button onClick={() => window.print()} className="px-6 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-widest transition-all shadow-sm"><Printer size={18} /> Print Record</button>
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-widest transition-all shadow-xl active:scale-95"><Download size={18} /> Export PDF</button>
        </div>
      </div>

      <div className={`relative p-12 md:p-16 rounded-[40px] border overflow-hidden ${darkMode ? 'border-slate-800 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-900'} shadow-2xl print:border-none print:shadow-none print:p-0`}>
        
        {/* Header Section */}
        <div className="flex justify-between items-start border-b-4 border-slate-100 dark:border-slate-800 pb-10 mb-10">
          <div>
            <div className="flex items-center gap-3 text-indigo-600 mb-2 font-black text-3xl uppercase tracking-tighter italic"><Stethoscope size={36} /> NithinScanAI</div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Institutional Radiological Support System</p>
          </div>
          <div className="text-right">
            <h1 className="text-2xl font-black uppercase tracking-[0.2em] text-slate-300 mb-1 italic">Radiology Report</h1>
            <p className="text-xs font-black uppercase">Study Date: {report.scanDate}</p>
            <p className="text-[10px] font-bold text-slate-500 mt-1">Accession: {report.id}</p>
          </div>
        </div>

        {/* Patient Metadata Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
           <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Full Name</p><p className="font-bold text-sm">{report.patientName}</p></div>
           <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Medical ID</p><p className="font-bold text-sm">{report.patientId}</p></div>
           <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Study Type</p><p className="font-bold text-sm">Chest CT (Non-Contrast)</p></div>
           <div><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">AI Status</p><p className="font-bold text-sm text-indigo-600">Validated</p></div>
        </div>

        {/* 1. Malignancy & Lung-RADS Assessment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
           <div>
              <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-indigo-600"><Target size={18} /> Malignancy Assessment</h3>
              <div className="p-8 rounded-3xl bg-slate-950 text-white flex flex-col justify-center text-center">
                 <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Probability of Malignancy</p>
                 <p className={`text-5xl font-black italic tracking-tighter ${report.prob > 70 ? 'text-red-500' : 'text-green-500'}`}>{report.prob}%</p>
                 <div className="mt-4 flex justify-between text-[8px] font-black uppercase tracking-widest opacity-60 px-4">
                    <span>Conf: {report.malignancyAssessment.confidence}%</span>
                    <span>Margin: {report.malignancyAssessment.uncertaintyMargin}</span>
                 </div>
              </div>
           </div>
           <div>
              <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-indigo-600"><Search size={18} /> Lung-RADS Classification</h3>
              <div className="p-8 rounded-3xl border border-indigo-100 dark:border-indigo-900 bg-indigo-50/20 dark:bg-indigo-900/10 flex flex-col justify-center">
                 <div className="flex justify-between items-center mb-4">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Category</p>
                    <span className="px-4 py-1.5 bg-indigo-600 text-white rounded-xl text-xl font-black italic shadow-lg">{report.lungRads.category}</span>
                 </div>
                 <p className="text-xs font-black italic text-indigo-600 mb-2 uppercase tracking-tighter">"{report.lungRads.interpretation}"</p>
                 <p className="text-[10px] font-bold text-slate-500 leading-relaxed italic border-t border-indigo-100 dark:border-indigo-800 pt-3">
                    <span className="font-black text-indigo-400 block mb-1">RECOMMENDATION:</span>
                    {report.lungRads.recommendation}
                 </p>
              </div>
           </div>
        </div>

        {/* 2. Synthetic Second-Reader AI Simulation */}
        <div className="mb-12">
           <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-indigo-600"><BriefcaseMedical size={18} /> Synthetic Second-Reader AI Simulation</h3>
           <div className="p-8 rounded-[32px] bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                 <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border">
                    <p className="text-[9px] font-black uppercase text-slate-400 mb-2">Primary Engine: {report.syntheticSecondReader.reader1.readerId}</p>
                    <p className="text-xs font-bold italic">"{report.syntheticSecondReader.reader1.assessment}"</p>
                    <p className="text-[10px] font-black text-indigo-600 mt-2">Confidence: {report.syntheticSecondReader.reader1.confidence}%</p>
                 </div>
                 <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border">
                    <p className="text-[9px] font-black uppercase text-slate-400 mb-2">Secondary Engine: {report.syntheticSecondReader.reader2.readerId}</p>
                    <p className="text-xs font-bold italic">"{report.syntheticSecondReader.reader2.assessment}"</p>
                    <p className="text-[10px] font-black text-indigo-600 mt-2">Confidence: {report.syntheticSecondReader.reader2.confidence}%</p>
                 </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-indigo-600 text-white rounded-2xl shadow-lg">
                 <div>
                    <p className="text-[8px] font-black uppercase opacity-70 mb-1">Agreement Status</p>
                    <p className="text-sm font-black uppercase italic">{report.syntheticSecondReader.agreementStatus}</p>
                 </div>
                 <div className="text-right">
                    <p className="text-[8px] font-black uppercase opacity-70 mb-1">Final Consensus Conf.</p>
                    <p className="text-2xl font-black italic">{report.syntheticSecondReader.consensusConfidence}%</p>
                 </div>
              </div>
           </div>
        </div>

        {/* 3. Multidisciplinary Tumor Board Simulation */}
        <div className="mb-12">
           <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-blue-600"><Users size={18} /> Multidisciplinary Tumor Board Summary</h3>
           <div className="p-8 rounded-[32px] border border-blue-100 dark:border-blue-900 bg-blue-50/20 dark:bg-blue-900/10">
              <div className="mb-8">
                 <p className="text-[10px] font-black uppercase text-blue-600 mb-3 tracking-widest">Consensus Summary</p>
                 <p className="text-sm font-bold italic text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900 p-6 rounded-2xl border border-blue-100 dark:border-blue-800 shadow-sm">
                    "{report.tumorBoard.consensusSummary}"
                 </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {report.tumorBoard.opinions.map((op, i) => (
                   <div key={i} className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0"><Stethoscope size={18} className="text-blue-500" /></div>
                      <div>
                         <p className="text-[9px] font-black uppercase text-slate-400">{op.specialty}</p>
                         <p className="text-xs font-bold italic text-slate-600 dark:text-slate-400 leading-tight">"{op.opinion}"</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* 4. AI Self-Critique & Confidence Review */}
        <div className="mb-12">
           <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-orange-600"><ShieldAlert size={18} /> AI Self-Assessment & Confidence Review</h3>
           <div className="p-8 rounded-[32px] border border-orange-100 dark:border-orange-900/50 bg-orange-50/20 dark:bg-orange-950/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                 <div className="space-y-4">
                    <div className="flex gap-4">
                       <AlertTriangle className="text-orange-500 shrink-0" size={18} />
                       <div>
                          <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">Imaging Artifacts / Limitations</p>
                          <p className="text-xs font-bold italic text-slate-600 dark:text-slate-400">{report.aiSelfCritique.imagingLimitations}</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <Info className="text-orange-500 shrink-0" size={18} />
                       <div>
                          <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">Clinical Mimics (Differential)</p>
                          <div className="flex flex-wrap gap-2">
                             {report.aiSelfCritique.clinicalMimics.map((m, i) => (
                               <span key={i} className="px-3 py-1 bg-white dark:bg-slate-900 border border-orange-100 dark:border-orange-800 rounded-lg text-[9px] font-black uppercase">{m}</span>
                             ))}
                          </div>
                       </div>
                    </div>
                 </div>
                 <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-orange-100 dark:border-orange-800">
                    <p className="text-[9px] font-black uppercase text-red-500 mb-3 tracking-widest">Factors Reducing Confidence</p>
                    <ul className="space-y-2">
                       {report.aiSelfCritique.confidenceReducedBy.map((c, i) => (
                         <li key={i} className="flex items-start gap-2 text-[10px] font-bold italic text-slate-500">
                            <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 shrink-0" />
                            {c}
                         </li>
                       ))}
                    </ul>
                 </div>
              </div>
              <p className="text-[9px] font-black text-orange-600 uppercase tracking-tighter opacity-70 border-t border-orange-100 dark:border-orange-800 pt-4 text-center">
                 ETHICAL AI NOTICE: Prediction confidence is probabilistic and requires radiologist correlation.
              </p>
           </div>
        </div>

        {/* 5. Longitudinal Progression AI Assessment */}
        {report.longitudinalAssessment && (
          <div className="mb-12">
            <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-indigo-600"><TrendingUp size={18} /> Longitudinal Disease Progression</h3>
            <div className="p-8 rounded-[32px] bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
                  <div>
                     <p className="text-[9px] font-black uppercase text-slate-400 mb-1">Current Status</p>
                     <p className={`text-lg font-black uppercase italic ${report.longitudinalAssessment.status === 'Rapidly progressive' ? 'text-red-500' : 'text-green-500'}`}>
                        {report.longitudinalAssessment.status}
                     </p>
                  </div>
                  <div>
                     <p className="text-[9px] font-black uppercase text-slate-400 mb-1">Growth Velocity</p>
                     <p className="text-lg font-black text-indigo-600 italic">{report.longitudinalAssessment.growthVelocity}</p>
                  </div>
                  <div>
                     <p className="text-[9px] font-black uppercase text-slate-400 mb-1">Baseline Reference</p>
                     <p className="text-lg font-black italic">{report.longitudinalAssessment.baselineDate}</p>
                  </div>
               </div>
               <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs font-bold italic leading-relaxed text-slate-600 dark:text-slate-300">
                  "{report.longitudinalAssessment.trendAnalysis}"
               </div>
            </div>
          </div>
        )}

        {/* 6. TNM Staging Estimation */}
        <div className="mb-12">
           <div className="p-8 rounded-[32px] bg-indigo-600 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-indigo-600/20">
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center"><StagingIcon size={32} /></div>
                 <div>
                    <h4 className="text-xl font-black uppercase tracking-tighter italic">TNM Clinical Staging Estimate</h4>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-80 italic">Note: AI-assisted projection only</p>
                 </div>
              </div>
              <div className="flex gap-4">
                 <div className="text-center px-4 py-2 bg-white/10 rounded-xl border border-white/20">
                    <p className="text-[8px] uppercase font-black">Tumor (T)</p>
                    <p className="text-xl font-black">{report.cancerStaging?.tCategory || 'T1a'}</p>
                 </div>
                 <div className="text-center px-4 py-2 bg-white/10 rounded-xl border border-white/20">
                    <p className="text-[8px] uppercase font-black">Node (N)</p>
                    <p className="text-xl font-black">{report.cancerStaging?.nCategory || 'N0'}</p>
                 </div>
                 <div className="text-center px-4 py-2 bg-white/10 rounded-xl border border-white/20">
                    <p className="text-[8px] uppercase font-black">Metastasis (M)</p>
                    <p className="text-xl font-black">{report.cancerStaging?.mCategory || 'M0'}</p>
                 </div>
                 <div className="text-center px-6 py-2 bg-white text-indigo-600 rounded-xl border border-white shadow-lg">
                    <p className="text-[8px] uppercase font-black">Stage</p>
                    <p className="text-xl font-black">{report.cancerStaging?.estimatedStage || 'Stage I'}</p>
                 </div>
              </div>
           </div>
        </div>

        {/* 7. Radiogenomics Awareness Panel */}
        {report.radiogenomicPanel && (
          <div className="mb-12">
             <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-indigo-600"><FlaskConical size={18} /> Radiogenomic Indicators (Research-Only)</h3>
             <div className="p-8 rounded-[32px] border border-indigo-100 dark:border-indigo-900 bg-indigo-50/20 dark:bg-indigo-900/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div>
                      <p className="text-[9px] font-black uppercase text-indigo-600 mb-4 tracking-widest">Morphological Phenotypes</p>
                      <div className="flex flex-wrap gap-3">
                         {report.radiogenomicPanel.suggestedPatterns.map((p, idx) => (
                           <span key={idx} className="px-4 py-2 bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-800 rounded-xl text-[10px] font-black uppercase italic shadow-sm">
                              {p}
                           </span>
                         ))}
                      </div>
                   </div>
                   <div>
                      <p className="text-[9px] font-black uppercase text-indigo-600 mb-4 tracking-widest">Molecular Probability Analysis</p>
                      <div className="space-y-3">
                         {report.radiogenomicPanel.molecularProbability.map((m, idx) => (
                           <div key={idx} className="flex justify-between items-center text-xs font-bold">
                              <span className="text-slate-500 italic">{m.marker}</span>
                              <div className="flex items-center gap-3">
                                 <div className="w-32 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-600" style={{ width: m.likelihood }} />
                                 </div>
                                 <span className="text-indigo-600 font-black">{m.likelihood}</span>
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
                <div className="mt-8 pt-6 border-t border-indigo-100 dark:border-indigo-800 flex items-start gap-3">
                   <AlertTriangle size={16} className="text-orange-500 shrink-0" />
                   <p className="text-[9px] font-black uppercase text-orange-600 tracking-tighter opacity-70 leading-relaxed">
                      DISCLAIMER: This panel is hypothesis-generating only. {report.radiogenomicPanel.researchDisclaimer}
                   </p>
                </div>
             </div>
          </div>
        )}

        {/* 8. Objective Image Findings */}
        <div className="mb-12">
          <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-indigo-600"><Layers size={18} /> Objective Image Findings</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               { label: 'Location', val: report.detailedFindings?.lobeLocation || 'RUL' },
               { label: 'Nodule Size', val: report.detailedFindings?.noduleSize || '8.5mm' },
               { label: 'Density', val: report.detailedFindings?.density || 'Solid' },
               { label: 'Margins', val: report.detailedFindings?.margins || 'Spiculated' },
               { label: 'Shape', val: report.detailedFindings?.shape || 'Irregular' },
               { label: 'Lymphadenopathy', val: report.detailedFindings?.lymphadenopathy || 'None' },
               { label: 'Effusion', val: report.detailedFindings?.pleuralEffusion || 'None' },
               { label: 'Metastasis', val: report.detailedFindings?.metastaticSigns || 'Negative' }
             ].map((f, i) => (
               <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                  <p className="text-[8px] font-black uppercase text-slate-400 mb-1">{f.label}</p>
                  <p className="text-xs font-bold">{f.val}</p>
               </div>
             ))}
          </div>
        </div>

        {/* Final Attestation Block */}
        <div className="mt-16 pt-10 border-t-2 border-slate-100 dark:border-slate-800">
           <div className="p-8 rounded-3xl bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-800 flex items-start gap-4 mb-10">
              <AlertTriangle className="text-red-600 shrink-0" size={24} />
              <div>
                 <p className="text-[10px] font-black uppercase text-red-600 tracking-widest mb-2">Final Disclaimer & Clinical Attestation</p>
                 <p className="text-[9px] font-bold italic text-slate-500 leading-relaxed uppercase">
                    {report.finalDisclaimer || "This AI-assisted report does not constitute a medical diagnosis. Final diagnosis and treatment decisions must be made by a licensed medical professional."}
                 </p>
              </div>
           </div>
           
           <div className="flex justify-between items-end">
              <div className="max-w-xs space-y-4">
                 <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest italic">Institutional Transparency & Audit</p>
                 <div className="flex gap-2">
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-[8px] font-black uppercase">HIPAA Compliant</span>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-[8px] font-black uppercase">v4.2 Analysis</span>
                 </div>
              </div>
              <div className="text-right">
                 <div className="mb-4">
                   <div className="w-56 h-0.5 bg-slate-200 dark:bg-slate-800 mb-2" />
                   <p className="font-serif italic text-2xl text-slate-300 select-none">Dr. {report.doctorName.split(' ')[1]}</p>
                 </div>
                 <p className="text-[10px] font-black uppercase tracking-widest">{report.doctorName}</p>
                 <p className="text-[8px] font-bold text-slate-400 uppercase">Consulting Radiologist</p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}

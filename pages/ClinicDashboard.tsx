
import React, { useState, useEffect } from 'react';
import { 
  Upload, BrainCircuit, Activity, Sparkles, User as UserIcon, ArrowRight, 
  Trash2, Eye, AlertCircle, RefreshCw, XCircle,
  Database, Target, ShieldCheck, Search, Maximize2, Minimize2,
  Columns, History, TrendingUp, FlaskConical, AlertTriangle, ShieldAlert,
  Users, Stethoscope, BriefcaseMedical, UserPlus, Hash, Phone, MapPin,
  ChevronRight,
  PlusCircle,
  ShieldPlus,
  CheckCircle,
  Clock
} from 'lucide-react';
import { generateAIFindings } from '../services/geminiService';
import { reportService } from '../services/reportService';
import { authService } from '../services/authService';
import { RiskLevel, AnalysisStatus, MedicalReport, LungRadsCategory, UserRole, DoctorSpecialty } from '../types';
import { useAuth } from '../App';
// Fix: use star import and destructuring for react-router-dom to resolve "no exported member" errors
import * as ReactRouterDOM from 'react-router-dom';

const { Link } = ReactRouterDOM as any;

const XAITimeline = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { label: 'Image Preprocessing', icon: <RefreshCw size={16} /> },
    { label: 'Lung Region Extraction', icon: <Database size={16} /> },
    { label: 'Feature Detection', icon: <Search size={16} /> },
    { label: 'Risk Scoring', icon: <Target size={16} /> },
    { label: 'Final Decision', icon: <ShieldCheck size={16} /> }
  ];

  return (
    <div className="w-full max-w-2xl space-y-4 mb-8">
      <div className="flex justify-between relative">
        <div className="absolute top-5 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -z-10" />
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
              idx <= currentStep 
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400'
            }`}>
              {idx < currentStep ? <ShieldCheck size={18} /> : step.icon}
            </div>
            <span className={`text-[9px] font-black uppercase tracking-widest text-center max-w-[80px] ${
              idx <= currentStep ? 'text-indigo-600' : 'text-slate-400'
            }`}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function ClinicDashboard({ darkMode }: { darkMode: boolean }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'new' | 'history' | 'register'>('new');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [patientData, setPatientData] = useState({ name: '', id: '', age: '' });
  const [currentReport, setCurrentReport] = useState<MedicalReport | null>(null);
  const [scannedHistory, setScannedHistory] = useState<MedicalReport[]>([]);

  const [regData, setRegData] = useState({
    username: '', fullName: '', age: '', phoneNumber: '', 
    address: '', aadhaarNumber: '', password: '', confirmPassword: ''
  });
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  const [slice, setSlice] = useState(50);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const [panPos, setPanPos] = useState({ x: 0, y: 0 });
  const [compareMode, setCompareMode] = useState(false);

  const previousScanMock = "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800";

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    setScannedHistory(reportService.getReports());
  };

  const deleteReport = (id: string) => {
    if (window.confirm('Are you sure you want to delete this clinical record?')) {
      reportService.deleteReport(id);
      loadHistory();
    }
  };

  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');

    if (!regData.username || !regData.fullName || !regData.password || !regData.confirmPassword) {
      return setRegError('Mandatory registration fields missing.');
    }
    if (regData.password !== regData.confirmPassword) {
      return setRegError('PIN mismatch verification failed.');
    }
    if (!regData.phoneNumber || !/^\d{10}$/.test(regData.phoneNumber)) {
      return setRegError('Phone must be exactly 10 numeric digits.');
    }
    if (!regData.aadhaarNumber || !/^\d{12}$/.test(regData.aadhaarNumber)) {
      return setRegError('Aadhaar must be exactly 12 numeric digits.');
    }
    const ageNum = parseInt(regData.age);
    if (isNaN(ageNum) || ageNum < 18) {
      return setRegError('Patient must be at least 18 years of age.');
    }

    try {
      authService.createUser({
        ...regData,
        role: UserRole.PATIENT,
        age: ageNum
      });
      setRegSuccess(`Patient ${regData.fullName} successfully registered.`);
      setRegData({
        username: '', fullName: '', age: '', phoneNumber: '', 
        address: '', aadhaarNumber: '', password: '', confirmPassword: ''
      });
    } catch (err: any) {
      setRegError(err.message);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const runAnalysis = async () => {
    if (!file || !patientData.name || !patientData.id) return;
    setIsAnalyzing(true);
    setAnalysisStep(0);

    for (let i = 0; i < 5; i++) {
      setAnalysisStep(i);
      await new Promise(r => setTimeout(r, 1000));
    }

    const mockProbability = Math.floor(Math.random() * 85) + 10;
    const mockRisk = mockProbability > 70 ? RiskLevel.HIGH : (mockProbability > 30 ? RiskLevel.MEDIUM : RiskLevel.LOW);
    
    const findings = await generateAIFindings(mockProbability, mockRisk);
    const now = new Date();

    const report: MedicalReport = {
      id: 'REC-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      patientName: patientData.name,
      patientId: patientData.id,
      age: parseInt(patientData.age) || 45,
      scanDate: now.toLocaleDateString(),
      scanTime: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      prob: mockProbability,
      risk: mockRisk,
      findings: findings.summary,
      detailedFindings: findings.detailedFindings,
      aiInterpretation: findings.aiInterpretation,
      malignancyAssessment: findings.malignancyAssessment,
      cancerStaging: findings.cancerStaging,
      lungRads: findings.lungRads,
      aiSelfCritique: findings.aiSelfCritique,
      syntheticSecondReader: findings.syntheticSecondReader,
      tumorBoard: findings.tumorBoard,
      longitudinalAssessment: findings.longitudinalAssessment,
      radiogenomicPanel: findings.radiogenomicPanel,
      clinicalSignificance: findings.clinicalSignificance,
      recommendations: findings.recommendations,
      limitations: findings.limitations,
      finalDisclaimer: findings.finalDisclaimer,
      status: AnalysisStatus.AWAITING_REVIEW,
      paymentStatus: 'UNPAID',
      paymentAmount: 500,
      clinicName: user?.fullName || 'Main Diagnosis Center',
      doctorName: 'Dr. Nithin (Assigned)',
      imageUrl: preview || '',
      previousImageUrl: previousScanMock,
      growthPercentage: 12.4,
    };

    setCurrentReport(report);
    setIsAnalyzing(false);
  };

  const sendToDoctor = () => {
    if (currentReport) {
      reportService.saveReport(currentReport);
      alert('Report transmitted to Radiologist for review.');
      resetForm();
      loadHistory();
      setActiveTab('history');
    }
  };

  const resetForm = () => {
    setFile(null);
    setPreview(null);
    setCurrentReport(null);
    setPatientData({ name: '', id: '', age: '' });
    setCompareMode(false);
    setZoom(1);
    setSlice(50);
  };

  const handlePan = (e: React.MouseEvent) => {
    if (isPanning) {
      setPanPos(prev => ({
        x: prev.x + e.movementX,
        y: prev.y + e.movementY
      }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pb-32">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black mb-2 uppercase italic tracking-tighter">Clinic Hub</h1>
          <p className="text-slate-500 font-medium italic">Authorized Station: {user?.fullName}</p>
        </div>
        
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-[24px] border border-slate-200 dark:border-slate-700 shadow-inner">
           <button onClick={() => setActiveTab('new')} className={`px-8 py-3 rounded-[18px] text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'new' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>
             <PlusCircle size={16}/> New Analysis
           </button>
           <button onClick={() => setActiveTab('register')} className={`px-8 py-3 rounded-[18px] text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'register' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>
             <ShieldPlus size={16}/> Register Patient
           </button>
           <button onClick={() => setActiveTab('history')} className={`px-8 py-3 rounded-[18px] text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'history' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>
             <History size={16}/> Global Records
           </button>
        </div>
      </div>

      {activeTab === 'register' && (
        <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-500">
           <div className={`p-10 rounded-[44px] border shadow-2xl ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center gap-6 mb-12">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-[20px] flex items-center justify-center shadow-xl shadow-indigo-600/20"><UserPlus size={32} /></div>
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter italic text-indigo-600">Register New Patient</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Clinical Terminal Patient Provisioning</p>
                </div>
              </div>
              
              {regError && <div className="mb-8 p-5 bg-red-50 text-red-600 border border-red-100 rounded-[22px] text-xs font-bold animate-shake flex items-center gap-4"><AlertCircle size={20}/> {regError}</div>}
              {regSuccess && <div className="mb-8 p-5 bg-green-50 text-green-600 border border-green-100 rounded-[22px] text-xs font-bold flex items-center gap-4"><CheckCircle size={20}/> {regSuccess}</div>}

              <form onSubmit={handleRegisterPatient} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Patient UID (Login Username)</label>
                    <div className="relative">
                      <Hash className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input type="text" value={regData.username} onChange={e => setRegData({...regData, username: e.target.value})} className={`w-full pl-12 pr-6 py-4 rounded-[20px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="p-unique-id" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Full Legal Name</label>
                    <div className="relative">
                      <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input type="text" value={regData.fullName} onChange={e => setRegData({...regData, fullName: e.target.value})} className={`w-full pl-12 pr-6 py-4 rounded-[20px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="e.g. Ramesh Kumar" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Age</label>
                    <input type="number" value={regData.age} onChange={e => setRegData({...regData, age: e.target.value})} className={`w-full px-6 py-4 rounded-[20px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="Min 18" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Mobile Contact</label>
                    <div className="relative">
                      <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input type="text" value={regData.phoneNumber} onChange={e => setRegData({...regData, phoneNumber: e.target.value})} className={`w-full pl-12 pr-6 py-4 rounded-[20px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="10 Digits" maxLength={10} />
                    </div>
                 </div>
                 <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Residential Address</label>
                    <textarea value={regData.address} onChange={e => setRegData({...regData, address: e.target.value})} className={`w-full px-6 py-4 rounded-[20px] border text-sm font-bold resize-none ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} rows={2} placeholder="Complete Residence Details..." />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Aadhaar Identification (12 Digits)</label>
                    <input type="text" value={regData.aadhaarNumber} onChange={e => setRegData({...regData, aadhaarNumber: e.target.value})} className={`w-full px-6 py-4 rounded-[20px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="1234 5678 9012" maxLength={12} />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Access Pin</label>
                    <input type="password" value={regData.password} onChange={e => setRegData({...regData, password: e.target.value})} className={`w-full px-6 py-4 rounded-[20px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="Security Pin" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 px-2 tracking-widest">Verify Pin</label>
                    <input type="password" value={regData.confirmPassword} onChange={e => setRegData({...regData, confirmPassword: e.target.value})} className={`w-full px-6 py-4 rounded-[20px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="Repeat Pin" />
                 </div>
                 <div className="md:col-span-2 pt-6">
                    <button type="submit" className="w-full py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[24px] font-black uppercase text-xs tracking-[0.2em] shadow-2xl transition-all active:scale-95 group">
                      Register & Securely Link Patient <ChevronRight size={18} className="inline ml-2 group-hover:translate-x-1 transition-transform"/>
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {activeTab === 'new' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in fade-in duration-500">
           <div className="lg:col-span-3 space-y-6">
            <div className={`p-8 rounded-[36px] border shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <h3 className="text-[11px] font-black uppercase tracking-widest mb-6 flex items-center gap-3 text-indigo-600">
                <UserIcon size={16} /> Patient Ingest
              </h3>
              <div className="space-y-5">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-slate-400 px-2">Patient UID</label>
                  <input 
                    type="text" 
                    placeholder="Search UID..." 
                    value={patientData.id}
                    onChange={e => setPatientData({...patientData, id: e.target.value})}
                    className={`w-full p-4 rounded-[18px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-slate-400 px-2">Patient Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Name verification..." 
                    value={patientData.name}
                    onChange={e => setPatientData({...patientData, name: e.target.value})}
                    className={`w-full p-4 rounded-[18px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-slate-400 px-2">Age</label>
                  <input 
                    type="number" 
                    placeholder="Age..." 
                    value={patientData.age}
                    onChange={e => setPatientData({...patientData, age: e.target.value})}
                    className={`w-full p-4 rounded-[18px] border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}
                  />
                </div>
              </div>
            </div>

            {currentReport && (
              <div className={`p-8 rounded-[36px] border shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h3 className="text-[11px] font-black uppercase tracking-widest mb-6 flex items-center gap-3 text-indigo-600">
                  <Maximize2 size={16} /> Windowing
                </h3>
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                      <span>Brightness</span>
                      <span className="text-indigo-600">{brightness}%</span>
                    </div>
                    <input type="range" min="50" max="200" value={brightness} onChange={e => setBrightness(parseInt(e.target.value))} className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                      <span>Contrast</span>
                      <span className="text-indigo-600">{contrast}%</span>
                    </div>
                    <input type="range" min="50" max="200" value={contrast} onChange={e => setContrast(parseInt(e.target.value))} className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                  </div>
                </div>
              </div>
            )}

            {!file ? (
              <div className={`p-10 border-4 border-dashed rounded-[36px] text-center transition-all ${darkMode ? 'border-slate-800 bg-slate-900/50 hover:border-indigo-500' : 'border-slate-200 bg-white hover:border-indigo-600'}`}>
                <Upload size={32} className="text-indigo-600 mx-auto mb-6" />
                <label className="text-[11px] font-black uppercase tracking-[0.2em] cursor-pointer text-indigo-600 block hover:scale-105 transition-transform">
                  Load Imaging Series
                  <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                </label>
                <p className="text-[9px] font-bold text-slate-400 uppercase mt-4">Support: DICOM / PNG / JPG</p>
              </div>
            ) : (
              <div className={`p-6 rounded-[36px] border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 mb-3">
                   <span>Slice Stack</span>
                   <span className="text-indigo-600">{slice}/100</span>
                </div>
                <input type="range" min="1" max="100" value={slice} onChange={e => setSlice(parseInt(e.target.value))} className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 mb-6" />
                <button onClick={() => setFile(null)} className="w-full py-3 text-[10px] font-black uppercase text-red-500 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 transition-colors rounded-xl border border-red-100 dark:border-red-900/20">Discard Sequence</button>
              </div>
            )}
          </div>

          <div className="lg:col-span-9">
             {isAnalyzing ? (
               <div className={`h-full min-h-[650px] flex flex-col items-center justify-center rounded-[44px] border shadow-2xl ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                 <BrainCircuit className="text-indigo-600 animate-pulse mb-10" size={72} />
                 <h2 className="text-2xl font-black uppercase tracking-[0.2em] italic animate-bounce mb-16">Synthetic AI Core Reasoning...</h2>
                 <XAITimeline currentStep={analysisStep} />
               </div>
             ) : currentReport ? (
               <div className="space-y-8 animate-in fade-in slide-in-from-right-10 duration-500">
                 <div className={`p-5 rounded-[24px] border flex items-center justify-between shadow-2xl ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-900 text-white border-slate-700'}`}>
                    <div className="flex items-center gap-8">
                       <div className="flex bg-slate-800 rounded-[14px] p-1.5 border border-slate-700">
                          <button onClick={() => setZoom(z => Math.max(1, z - 0.2))} className="p-2.5 hover:bg-slate-700 rounded-lg transition-colors"><Minimize2 size={16}/></button>
                          <span className="px-4 text-[11px] font-black flex items-center">{(zoom * 100).toFixed(0)}%</span>
                          <button onClick={() => setZoom(z => Math.min(3, z + 0.2))} className="p-2.5 hover:bg-slate-700 rounded-lg transition-colors"><Maximize2 size={16}/></button>
                       </div>
                       <button onClick={() => setCompareMode(!compareMode)} className={`flex items-center gap-3 px-6 py-3 rounded-[14px] text-[10px] font-black uppercase tracking-widest transition-all ${compareMode ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}>
                          <Columns size={18} /> {compareMode ? 'Exit Comparison' : 'Temporal Comparison'}
                       </button>
                    </div>
                    <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em]">
                       <span className="text-indigo-400 bg-indigo-400/10 px-3 py-1 rounded-md border border-indigo-400/20">REC: {currentReport.id}</span>
                       <span className="text-slate-400">{currentReport.scanTime}</span>
                    </div>
                 </div>

                 <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 h-[550px]">
                    <div className={`${compareMode ? 'lg:col-span-6' : 'lg:col-span-12'} relative bg-[#020202] rounded-[44px] overflow-hidden border-4 border-slate-900 shadow-2xl cursor-crosshair group`}
                         onMouseDown={() => setIsPanning(true)} onMouseUp={() => setIsPanning(false)} onMouseMove={handlePan}>
                       <img src={currentReport.imageUrl} alt="Sequence" className="w-full h-full object-contain transition-all duration-300" style={{ filter: `brightness(${brightness}%) contrast(${contrast}%)`, transform: `scale(${zoom}) translate(${panPos.x}px, ${panPos.y}px)` }} />
                    </div>
                    {compareMode && (
                      <div className="lg:col-span-6 relative bg-[#020202] rounded-[44px] overflow-hidden border-4 border-slate-900 shadow-2xl animate-in slide-in-from-right duration-700">
                         <img src={currentReport.previousImageUrl} alt="Baseline" className="w-full h-full object-contain opacity-60 grayscale" style={{ filter: `brightness(${brightness}%) contrast(${contrast}%)` }} />
                      </div>
                    )}
                 </div>

                 <div className="flex gap-6 items-end pb-12">
                    <button onClick={() => setCurrentReport(null)} className="flex-1 py-6 border-2 border-slate-100 dark:border-slate-800 rounded-[28px] font-black uppercase text-xs tracking-[0.2em] text-slate-400 hover:bg-slate-50 transition-all">Cancel Review</button>
                    <button onClick={sendToDoctor} className="flex-[2.5] py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[28px] font-black uppercase text-xs tracking-[0.3em] shadow-2xl flex items-center justify-center gap-4 transition-all hover:scale-[1.02] active:scale-95 group">
                      Transmit Findings to Radiologist <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                 </div>
               </div>
             ) : (
               <div className={`h-full min-h-[600px] flex flex-col items-center justify-center rounded-[44px] border-4 border-dashed transition-all ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <Activity className="text-slate-300 mb-8" size={64} />
                  <p className="text-lg font-black text-slate-400 uppercase tracking-[0.4em] italic">Station Standby</p>
                  <button 
                    disabled={!file || !patientData.name || !patientData.id}
                    onClick={runAnalysis}
                    className={`mt-12 px-16 py-6 rounded-[28px] font-black uppercase text-xs tracking-[0.3em] shadow-2xl transition-all ${(!file || !patientData.name || !patientData.id) ? 'bg-slate-200 text-slate-400 cursor-not-allowed scale-95 opacity-50' : 'bg-indigo-600 text-white hover:scale-105 active:scale-95'}`}
                  >
                    Execute Clinical Reasoning
                  </button>
               </div>
             )}
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className={`rounded-[44px] border overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-500 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-2xl'}`}>
          <div className="p-10 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
             <div>
                <h3 className="text-xl font-black uppercase tracking-tighter italic">Clinical Registry</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Institutional Study Log</p>
             </div>
             <span className="px-6 py-2 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">{scannedHistory.length} Study Entries</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <th className="px-10 py-6">Patient Entity</th>
                  <th className="px-10 py-6">Study ID</th>
                  <th className="px-10 py-6">Inference Status</th>
                  <th className="px-10 py-6 text-center">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {scannedHistory.map(report => (
                  <tr key={report.id} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 transition-all">
                    <td className="px-10 py-7">
                      <div>
                        <p className="font-black text-sm uppercase tracking-tight">{report.patientName}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Ref: {report.patientId}</p>
                      </div>
                    </td>
                    <td className="px-10 py-7">
                      <p className="font-mono text-xs text-indigo-600 font-black">{report.id}</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-tighter mt-1">{report.scanDate}</p>
                    </td>
                    <td className="px-10 py-7">
                      <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${report.status === AnalysisStatus.PAYMENT_COMPLETED ? 'bg-green-50 text-green-600 border-green-200' : 'bg-indigo-50 text-indigo-600 border-indigo-100'}`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="px-10 py-7">
                       <div className="flex justify-center gap-3">
                         <Link to={`/report/${report.id}`} className="p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-[14px] text-slate-400 hover:text-indigo-600 transition-all shadow-sm"><Eye size={16} /></Link>
                         <button onClick={() => deleteReport(report.id)} className="p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-[14px] text-slate-400 hover:text-red-500 transition-all shadow-sm"><Trash2 size={16} /></button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

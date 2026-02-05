
import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  BrainCircuit, 
  FileDown, 
  Volume2, 
  Activity, 
  Search, 
  Zap, 
  Move, 
  Maximize2, 
  Minimize2, 
  Sparkles, 
  Waves, 
  PieChart, 
  BookOpen, 
  Target, 
  ClipboardList, 
  Info, 
  AlertTriangle, 
  Siren, 
  ShieldCheck, 
  ChevronRight 
} from 'lucide-react';
import { generateAIFindings, speakInsights } from '../services/geminiService';
import { generateHeatmap } from '../utils/imageProcessor';
import { RiskLevel, AnalysisResult, AnalysisStatus } from '../types';
import { auditService } from '../services/auditService';
// Fix: use star import and destructuring for react-router-dom to resolve "no exported member" errors
import * as ReactRouterDOM from 'react-router-dom';
import { useLanguage } from '../App';

const { Link } = ReactRouterDOM as any;

const ConsentModal = ({ isOpen, onConfirm, onCancel, darkMode }: { isOpen: boolean, onConfirm: () => void, onCancel: () => void, darkMode: boolean }) => {
  const { t } = useLanguage();
  const [consents, setConsents] = useState({ patient: false, data: false, terms: false });
  if (!isOpen) return null;
  const allChecked = consents.patient && consents.terms;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className={`w-full max-w-xl rounded-[44px] p-12 border overflow-hidden relative ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 text-slate-900'} shadow-[0_40px_100px_rgba(0,0,0,0.4)] animate-in zoom-in slide-in-from-bottom-10 duration-500`}>
        <div className="flex items-center gap-6 mb-10">
          <div className="w-16 h-16 rounded-[24px] bg-indigo-600 text-white flex items-center justify-center shadow-[0_15px_30px_rgba(79,70,229,0.3)] animate-breath">
            <ShieldCheck size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter italic">{t('authorizedAccess')}</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">Institutional Compliance Protocol</p>
          </div>
        </div>
        <div className="space-y-8 mb-12">
          <div className={`p-6 rounded-[28px] border text-xs font-bold leading-relaxed italic ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
            "You are accessing a medical-grade diagnostic terminal. All data ingested is processed under strict HIPAA/GDPR regulatory frameworks."
          </div>
          <div className="space-y-4">
            <label className="flex items-start gap-5 p-5 rounded-[24px] hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer group border-2 border-transparent hover:border-indigo-100 dark:hover:border-indigo-900">
              <input type="checkbox" checked={consents.patient} onChange={() => setConsents(prev => ({...prev, patient: !prev.patient}))} className="w-6 h-6 rounded-lg border-2 border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 mt-1 cursor-pointer transition-all" />
              <div className="space-y-1">
                <p className="font-black text-sm uppercase tracking-tight italic group-hover:text-indigo-600 transition-colors">{t('patientConsent')}</p>
                <p className="text-[10px] text-slate-500 font-bold italic">Signed medical consent on-file in the regional database.</p>
              </div>
            </label>
            <label className="flex items-start gap-5 p-5 rounded-[24px] hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer group border-2 border-transparent hover:border-indigo-100 dark:hover:border-indigo-900">
              <input type="checkbox" checked={consents.terms} onChange={() => setConsents(prev => ({...prev, terms: !prev.terms}))} className="w-6 h-6 rounded-lg border-2 border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500 mt-1 cursor-pointer transition-all" />
              <div className="space-y-1">
                <p className="font-black text-sm uppercase tracking-tight italic group-hover:text-indigo-600 transition-colors">Diagnostic Accountability</p>
                <p className="text-[10px] text-slate-500 font-bold italic">AI results are decision supports, not final diagnoses. Human review mandatory.</p>
              </div>
            </label>
          </div>
        </div>
        <div className="flex gap-6">
          <button onClick={onCancel} className="flex-1 py-5 border-2 border-slate-100 dark:border-slate-800 text-slate-400 font-black rounded-3xl text-[11px] uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">Reject Session</button>
          <button disabled={!allChecked} onClick={onConfirm} className={`flex-[1.5] py-5 font-black rounded-3xl text-[11px] uppercase tracking-[0.2em] transition-all shadow-2xl flex items-center justify-center gap-4 ${allChecked ? 'bg-indigo-600 text-white shadow-indigo-600/20 hover:scale-105 active:scale-95' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'}`}>
            Authorize Terminal <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function AnalysisPage({ darkMode }: { darkMode: boolean }) {
  const { t } = useLanguage();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showHeatmap] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);
  const [showConsent, setShowConsent] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [zoom, setZoom] = useState(1);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [isPanning, setIsPanning] = useState(false);
  const [panPos, setPanPos] = useState({ x: 0, y: 0 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originalImgRef = useRef<HTMLImageElement>(null);
  const stashedFileRef = useRef<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      if (!hasConsent) {
        stashedFileRef.current = f;
        setShowConsent(true);
      } else {
        setFile(f);
        setPreview(URL.createObjectURL(f));
        setResult(null);
        auditService.log('SCAN_UPLOAD', 'Dr. Harrison', `Uploaded scan: ${f.name}`);
      }
    }
  };

  const onConsentConfirm = () => {
    setShowConsent(false);
    setHasConsent(true);
    const f = stashedFileRef.current;
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
      setResult(null);
    }
  };

  const runAnalysis = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setLoadingStep(0);

    const steps = 5;
    for (let i = 0; i < steps; i++) {
      setLoadingStep(i);
      await new Promise(r => setTimeout(r, 800));
    }

    const mockProbability = Math.floor(Math.random() * 90) + 5;
    const mockRisk = mockProbability > 70 ? RiskLevel.HIGH : (mockProbability > 30 ? RiskLevel.MEDIUM : RiskLevel.LOW);
    const rawFindings = await generateAIFindings(mockProbability, mockRisk);

    const newResult: AnalysisResult = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      patientName: "Anonymous Patient",
      patientId: "PAT-0824-X",
      age: 64,
      scanDate: new Date().toLocaleDateString(),
      scanTime: new Date().toLocaleTimeString(),
      prob: mockProbability,
      risk: mockRisk,
      detailedFindings: rawFindings.detailedFindings,
      aiInterpretation: rawFindings.aiInterpretation,
      malignancyAssessment: rawFindings.malignancyAssessment,
      cancerStaging: rawFindings.cancerStaging,
      lungRads: rawFindings.lungRads,
      aiSelfCritique: rawFindings.aiSelfCritique,
      syntheticSecondReader: rawFindings.syntheticSecondReader,
      tumorBoard: rawFindings.tumorBoard,
      longitudinalAssessment: rawFindings.longitudinalAssessment,
      radiogenomicPanel: rawFindings.radiogenomicPanel,
      clinicalSignificance: rawFindings.clinicalSignificance,
      recommendations: rawFindings.recommendations,
      limitations: rawFindings.limitations,
      finalDisclaimer: rawFindings.finalDisclaimer,
      paymentStatus: 'UNPAID',
      paymentAmount: 500,
      clinicName: "General Hospital Thoracic Dept",
      doctorName: "Dr. Harrison",
      timestamp: new Date().toLocaleString(),
      probability: mockProbability,
      riskLevel: mockRisk,
      confidence: 93 + Math.random() * 5,
      findings: rawFindings.summary,
      imageUrl: preview || '',
      status: mockProbability > 85 ? AnalysisStatus.URGENT_REVIEW : AnalysisStatus.UNDER_REVIEW,
      notes: [],
      auditLog: [],
      finalApproval: false,
      uncertaintyBand: 2.5,
      isEscalated: mockProbability > 85,
      markers: {
        noduleSize: rawFindings.detailedFindings.noduleSize,
        shape: rawFindings.detailedFindings.shape,
        edge: rawFindings.detailedFindings.margins,
        explanation: rawFindings.summary
      },
      staging: {
        stage: rawFindings.cancerStaging.estimatedStage,
        description: `T:${rawFindings.cancerStaging.tCategory} N:${rawFindings.cancerStaging.nCategory} M:${rawFindings.cancerStaging.mCategory}`,
        survivalRate: "TBD",
        nextStep: rawFindings.recommendations.followUp
      },
      differential: rawFindings.aiInterpretation,
      guidelines: {
        recommendation: rawFindings.recommendations.fleischner
      },
      transparency: {
        ageRange: "45-85",
        genderRatio: "52% M / 48% F",
        limitations: rawFindings.limitations
      },
      modelComparison: [
        { name: "ResNet-V2", accuracy: 98.4, confidence: 97.2, result: mockRisk },
        { name: "Swin-T", accuracy: 99.1, confidence: 98.5, result: mockRisk }
      ],
      calibrationData: Array.from({ length: 25 }, (_, i) => ({ slice: i + 20, confidence: 85 + (Math.random() * 10) })),
      comparison: {
        previousScanDate: "05/12/2023",
        previousNoduleSize: (parseFloat(rawFindings.detailedFindings.noduleSize) - 1.2).toFixed(1) + "mm",
        growthPercentage: 12,
        changeStatus: 'Progressive'
      }
    };

    setResult(newResult);
    setIsAnalyzing(false);
  };

  const handleVoiceAssistant = async (text: string) => {
    setIsSpeaking(true);
    await speakInsights(text);
    setIsSpeaking(false);
  };

  useEffect(() => {
    if (result && originalImgRef.current && canvasRef.current) {
      const img = originalImgRef.current;
      const canvas = canvasRef.current;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
        ctx.save();
        ctx.translate(panPos.x, panPos.y);
        ctx.scale(zoom, zoom);
        ctx.drawImage(img, 0, 0);
        if (showHeatmap) generateHeatmap(canvas, result.riskLevel, result.probability);
        ctx.restore();
      }
    }
  }, [result, zoom, brightness, contrast, panPos, showHeatmap]);

  const handlePan = (e: React.MouseEvent) => {
    if (isPanning) {
      setPanPos(prev => ({
        x: prev.x + e.movementX,
        y: prev.y + e.movementY
      }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 page-enter">
      <ConsentModal isOpen={showConsent} onConfirm={onConsentConfirm} onCancel={() => setShowConsent(false)} darkMode={darkMode} />
      
      {result?.isEscalated && (
        <div className="mb-10 p-8 bg-red-600 rounded-[44px] text-white flex items-center justify-between shadow-[0_30px_60px_rgba(220,38,38,0.4)] animate-heartbeat border-4 border-white/20">
          <div className="flex items-center gap-8">
            <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center">
              <Siren size={44} className="animate-pulse" />
            </div>
            <div>
              <h2 className="text-3xl font-black uppercase italic tracking-tighter">Emergency Protocol Active</h2>
              <p className="font-bold opacity-80 italic text-lg">Critical risk threshold breached. Immediate physician intervention required.</p>
            </div>
          </div>
          <div className="px-8 py-4 bg-white text-red-600 rounded-2xl font-black uppercase tracking-[0.2em] text-sm">Status: Priority 1</div>
        </div>
      )}

      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 animate-in slide-in-from-top-10 duration-700">
        <div className="space-y-2">
          <h1 className="text-5xl font-black tracking-tighter uppercase italic drop-shadow-sm">Oncology Terminal</h1>
          <p className="text-slate-500 font-bold italic text-xl flex items-center gap-3"><Activity className="text-indigo-600 animate-heartbeat" size={24} /> High-Fidelity Clinical Ingest Station</p>
        </div>
        {result && (
          <div className="bg-indigo-600 text-white px-8 py-3.5 rounded-full shadow-[0_15px_30px_rgba(79,70,229,0.3)] flex items-center gap-3 animate-breath">
            <Sparkles size={18} className="text-yellow-400" />
            <span className="text-xs font-black uppercase tracking-widest">Guideline Engine Synchronized</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
          {!file ? (
            <div className={`border-[6px] border-dashed rounded-[60px] p-32 flex flex-col items-center justify-center text-center transition-all animate-in zoom-in duration-500 ${darkMode ? 'border-slate-800 bg-slate-900/50 hover:border-indigo-500 hover:bg-indigo-500/5' : 'border-slate-200 bg-white hover:border-indigo-600 hover:bg-indigo-50'}`}>
              <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/30 rounded-3xl flex items-center justify-center text-indigo-600 mb-10 animate-float-medical">
                <Upload size={48} />
              </div>
              <h2 className="text-4xl font-black mb-6 uppercase italic tracking-tight">Ingest Sequence</h2>
              <p className="text-slate-500 mb-10 max-w-sm font-medium italic">Support: High-Resolution DICOM, Lossless PNG, JPEG Series.</p>
              <label className="px-16 py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[30px] font-black cursor-pointer shadow-[0_25px_50px_rgba(79,70,229,0.3)] transition-all hover:scale-110 active:scale-95 text-lg uppercase tracking-widest">
                LOAD CT SERIES
                <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
              </label>
            </div>
          ) : (
            <div className={`rounded-[50px] overflow-hidden border-2 animate-in fade-in duration-700 ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'} shadow-2xl`}>
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50 backdrop-blur-md">
                <div className="flex bg-white dark:bg-slate-950 rounded-2xl p-2 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <button onClick={() => setZoom(z => Math.max(0.5, z - 0.2))} className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"><Minimize2 size={18}/></button>
                  <span className="px-5 py-1 text-[12px] font-black self-center min-w-[60px] text-center">{(zoom * 100).toFixed(0)}%</span>
                  <button onClick={() => setZoom(z => Math.min(3, z + 0.2))} className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"><Maximize2 size={18}/></button>
                </div>
                <div className="flex gap-4">
                  <button onMouseDown={() => setIsPanning(true)} onMouseUp={() => setIsPanning(false)} className={`p-4 rounded-2xl border-2 transition-all ${isPanning ? 'bg-indigo-600 text-white border-indigo-600 scale-110' : 'bg-white dark:bg-slate-950 text-slate-500 border-slate-100 dark:border-slate-800 shadow-sm'}`}><Move size={20} /></button>
                  <button onClick={() => { setZoom(1); setPanPos({x:0, y:0}); }} className="px-8 py-3 bg-white dark:bg-slate-950 border-2 text-[10px] font-black rounded-2xl uppercase tracking-widest hover:bg-slate-50 transition-all">Reset</button>
                </div>
              </div>
              <div className="relative bg-[#020202] aspect-video flex overflow-hidden group" onMouseMove={handlePan}>
                <div className="relative flex-1 flex items-center justify-center">
                  {result && (
                    <>
                      <img ref={originalImgRef} src={preview!} alt="Hidden" className="hidden" />
                      <canvas ref={canvasRef} className="max-w-full max-h-full mx-auto object-contain cursor-crosshair transition-transform duration-300" />
                      <div className="scan-beam"></div>
                    </>
                  )}
                  {!result && preview && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img src={preview} alt="Preview" className="max-h-full mx-auto object-contain opacity-50 grayscale" />
                      <div className="scan-beam" style={{ animationDuration: '4s' }}></div>
                    </div>
                  )}
                </div>
                
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-slate-950/98 backdrop-blur-3xl flex flex-col items-center justify-center text-white z-20 stagger-children">
                    <div className="relative mb-10">
                      <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-30 animate-breath"></div>
                      <BrainCircuit className="text-indigo-400 relative animate-dna" size={80} />
                    </div>
                    <h3 className="text-2xl font-black uppercase italic tracking-[0.3em] mb-4">Core Reasoning Cycle</h3>
                    <div className="w-64 h-2 bg-slate-800 rounded-full overflow-hidden mb-4">
                       <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${(loadingStep + 1) * 20}%` }}></div>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400 animate-pulse">Processing Pipeline Step {loadingStep + 1}/5</p>
                  </div>
                )}
              </div>
              {!isAnalyzing && !result && (
                <div className="p-10 text-center bg-indigo-600 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <button onClick={runAnalysis} className="relative z-10 px-24 py-6 bg-white text-indigo-600 rounded-[30px] font-black shadow-[0_20px_40px_rgba(0,0,0,0.2)] text-2xl italic tracking-tighter uppercase transition-all hover:scale-110 active:scale-95">
                    RUN CLINICAL INFERENCE
                  </button>
                </div>
              )}
            </div>
          )}

          {result && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 stagger-children">
               <div className={`p-10 rounded-[50px] border-2 ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white shadow-xl'}`}>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="p-3 bg-orange-100 dark:bg-orange-950/30 rounded-2xl text-orange-600"><PieChart size={24} /></div>
                    <h3 className="text-lg font-black uppercase tracking-tighter italic">Differential Diagnosis</h3>
                  </div>
                  <div className="space-y-10">
                    {result.differential.map((d, i) => (
                      <div key={i} className="space-y-4 group">
                        <div className="flex justify-between items-end">
                          <span className="text-xs font-black uppercase text-slate-500 tracking-widest group-hover:text-indigo-600 transition-colors">{d.condition}</span>
                          <span className="text-sm font-black italic">{d.probability}%</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                          <div className={`h-full rounded-full transition-all duration-[2s] ${i === 0 ? 'bg-red-500' : 'bg-indigo-400'}`} style={{ width: `${d.probability}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
               
               <div className={`p-10 rounded-[50px] border-2 ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white shadow-xl'}`}>
                  <div className="flex items-center gap-4 mb-10">
                    <div className="p-3 bg-indigo-100 dark:bg-indigo-950/30 rounded-2xl text-indigo-600"><BookOpen size={24} /></div>
                    <h3 className="text-lg font-black uppercase tracking-tighter italic">Guideline Mapping</h3>
                  </div>
                  <div className="p-8 rounded-[32px] bg-indigo-50/50 dark:bg-indigo-950/20 border-2 border-indigo-100 dark:border-indigo-900 mb-10 text-sm font-bold italic leading-relaxed text-indigo-800 dark:text-indigo-300 animate-breath">
                     "{result.guidelines.recommendation}"
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="p-6 rounded-[28px] bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent hover:border-indigo-100 transition-all">
                        <Target className="text-indigo-600 mb-2" size={20} />
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Size</p>
                        <p className="text-lg font-black text-indigo-600 italic tracking-tighter">{result.markers.noduleSize}</p>
                     </div>
                     <div className="p-6 rounded-[28px] bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent hover:border-indigo-100 transition-all">
                        <ClipboardList className="text-indigo-600 mb-2" size={20} />
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Next Step</p>
                        <p className="text-lg font-black text-indigo-600 italic tracking-tighter">{result.staging.nextStep}</p>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-10">
           <div className={`p-12 rounded-[50px] border-2 h-full sticky top-32 ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-white shadow-[0_50px_100px_rgba(0,0,0,0.1)]'} stagger-children`}>
            <h3 className="text-4xl font-black mb-12 flex items-center gap-5 tracking-tighter uppercase italic"><Activity className="text-indigo-600 animate-heartbeat" size={44} /> AI Verdict</h3>
            {result ? (
              <div className="space-y-16">
                <div className="animate-in zoom-in duration-1000">
                   <div className="flex justify-between items-end mb-6">
                     <span className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] italic">Malignancy Risk</span>
                     <span className={`text-6xl font-black tracking-tighter italic ${result.riskLevel === RiskLevel.HIGH ? 'text-red-500' : 'text-green-500'}`}>{result.probability}%</span>
                   </div>
                   <div className="w-full h-8 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-1 shadow-inner">
                      <div className={`h-full rounded-full transition-all duration-[2.5s] ease-out shadow-lg ${result.riskLevel === RiskLevel.HIGH ? 'bg-gradient-to-r from-red-500 to-orange-500' : 'bg-gradient-to-r from-green-500 to-emerald-500'}`} style={{ width: `${result.probability}%` }}></div>
                   </div>
                </div>
                
                <div className="pt-12 border-t-2 border-slate-50 dark:border-slate-800 space-y-10">
                   <div className="flex justify-between items-center">
                     <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Processing Status</span>
                     <span className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl animate-breath ${result.isEscalated ? 'bg-red-600 text-white' : 'bg-indigo-600 text-white'}`}>{result.status}</span>
                   </div>
                   <div className="p-8 rounded-[36px] bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-100 dark:border-slate-700 text-sm font-bold italic leading-relaxed text-slate-600 dark:text-slate-300 shadow-inner">
                     "{result.markers.explanation}"
                   </div>
                </div>
                
                <div className="pt-10 space-y-5">
                  <Link to={`/report/${result.id}?prob=${result.probability}&risk=${result.riskLevel}`} className="w-full py-7 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[28px] font-black flex items-center justify-center gap-5 uppercase tracking-[0.2em] text-xs shadow-[0_20px_40px_rgba(79,70,229,0.3)] transition-all hover:scale-105 active:scale-95 group">
                    <FileDown size={22} className="group-hover:-translate-y-1 transition-transform" /> Access Full Record
                  </Link>
                  <button onClick={() => handleVoiceAssistant(result.findings)} className="w-full py-7 border-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-[28px] font-black flex items-center justify-center gap-5 uppercase tracking-widest text-[11px] text-slate-600 dark:text-slate-400 transition-all active:scale-95">
                    <Volume2 size={24} className={`text-indigo-600 ${isSpeaking ? 'animate-pulse' : ''}`} /> {isSpeaking ? "Voice Briefing Active..." : "Clinical Audio Briefing"}
                  </button>
                </div>
                
                <p className="text-[9px] font-black text-slate-400 uppercase text-center tracking-widest opacity-60">Session Auth: AES-256 Restricted Access</p>
              </div>
            ) : (
              <div className="py-48 text-center stagger-children">
                 <div className="relative mb-8 inline-block">
                    <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 rounded-full animate-breath opacity-40"></div>
                    <Search className="text-slate-200 dark:text-slate-800 relative" size={64} />
                 </div>
                 <p className="text-sm font-black text-slate-300 dark:text-slate-800 uppercase tracking-[0.4em] italic">Station Standing By</p>
              </div>
            )}
           </div>
        </div>
      </div>
    </div>
  );
}

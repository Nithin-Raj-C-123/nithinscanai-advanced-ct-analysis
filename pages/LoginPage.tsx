
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { useAuth } from '../App';
import { UserRole } from '../types';
import { authService } from '../services/authService';
import { ShieldCheck, Lock, User as UserIcon, AlertCircle, Building2, Stethoscope, Users, ShieldAlert, ArrowLeft } from 'lucide-react';

const { useNavigate, useParams, Link } = ReactRouterDOM as any;

interface LoginPageProps {
  darkMode: boolean;
  restrictedRole?: UserRole;
}

export default function LoginPage({ darkMode, restrictedRole }: LoginPageProps) {
  const { portal } = useParams();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isIsolated, setIsIsolated] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  // If restrictedRole is provided, we use that. Otherwise use the portal param from URL
  const activeRole = restrictedRole || (
    portal === 'admin' ? UserRole.ADMIN : 
    portal === 'clinic' ? UserRole.CLINIC : 
    portal === 'doctor' ? UserRole.DOCTOR : 
    UserRole.PATIENT
  );

  useEffect(() => {
    // Determine if this is an isolated login based on how the user arrived or if it's restricted
    const hash = window.location.hash.toLowerCase();
    if (hash.includes(portal) || restrictedRole) {
      setIsIsolated(true);
    }
  }, [portal, restrictedRole]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = authService.authenticate(username, password, activeRole);

    if (user) {
      login(user);
      const targetPortal = activeRole.toLowerCase();
      navigate(`/${targetPortal}`);
    } else {
      setError(`Access denied for ${activeRole.toUpperCase()} vault. Invalid UID or security PIN.`);
    }
  };

  const getPortalDetails = () => {
    switch(activeRole) {
      case UserRole.ADMIN: return { icon: <ShieldAlert className="text-red-500" />, name: 'Admin Control Center', color: 'border-red-500/20' };
      case UserRole.CLINIC: return { icon: <Building2 className="text-indigo-600" />, name: 'Clinic Diagnosis Chamber', color: 'border-indigo-500/20' };
      case UserRole.DOCTOR: return { icon: <Stethoscope className="text-blue-600" />, name: 'Physician Review Vault', color: 'border-blue-500/20' };
      case UserRole.PATIENT: return { icon: <Users className="text-green-600" />, name: 'Patient Record Access', color: 'border-green-500/20' };
      default: return { icon: <ShieldCheck />, name: 'Secure Login', color: 'border-slate-500/20' };
    }
  };

  const details = getPortalDetails();

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-black`}>
      
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600 rounded-full blur-[160px] animate-pulse"></div>
         <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:32px_32px]"></div>
      </div>

      <div className={`w-full max-w-md p-10 rounded-[44px] border-2 backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] z-10 transition-all duration-500 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/90 border-slate-200'} ${details.color}`}>
        
        {(!isIsolated && !restrictedRole) && (
          <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-indigo-500 transition-colors mb-8 group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Main Terminal
          </Link>
        )}

        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-black/40 border border-white/5 backdrop-blur-xl rounded-[24px] flex items-center justify-center mx-auto mb-6 shadow-2xl transition-transform hover:scale-110 duration-500">
            {React.cloneElement(details.icon as React.ReactElement<any>, { size: 40 })}
          </div>
          <h1 className={`text-3xl font-black uppercase tracking-tighter italic ${darkMode ? 'text-white' : 'text-slate-900'}`}>{details.name}</h1>
          <div className="h-1 w-12 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3">Identity Verification Sequence</p>
        </div>

        {error && (
          <div className="mb-8 p-5 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl flex items-center gap-4 text-[11px] font-bold animate-shake italic">
            <AlertCircle size={20} /> {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-3">Registry UID</label>
            <div className="relative">
              <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Institutional ID"
                className={`w-full pl-14 pr-6 py-5 rounded-[22px] border-2 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'}`}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-3">Access PIN</label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Entry PIN"
                className={`w-full pl-14 pr-6 py-5 rounded-[22px] border-2 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all ${darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'}`}
              />
            </div>
          </div>

          <button type="submit" className="w-full py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[24px] font-black uppercase tracking-[0.4em] text-xs shadow-2xl shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-95 group">
            Decrypt & Initialize <ShieldCheck size={18} className="inline ml-2 group-hover:rotate-12 transition-transform" />
          </button>
        </form>

        <div className="mt-12 text-center">
           <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest italic">Encrypted Session: AES-256 RSA-4096 Enabled</p>
        </div>
      </div>
      
      <div className="absolute bottom-8 text-center text-slate-700 select-none">
         <p className="text-[10px] font-black uppercase tracking-[0.5em]">Thoracic Diagnostic Terminal Node</p>
         <p className="text-[8px] font-bold italic mt-2 opacity-50">© 2024 NithinScanAI Institutional Systems</p>
      </div>
    </div>
  );
}

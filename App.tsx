
import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { 
  Activity, 
  Stethoscope,
  LogOut,
  User as UserIcon,
  ArrowLeft,
  Palette,
  ChevronDown,
  Monitor,
  Heart,
  Globe,
  Ghost,
  Cpu,
  Palette as ColorIcon,
  Trees,
  Briefcase,
  Accessibility,
  Smartphone,
  Sparkles,
  MapPin,
  Eye,
  Zap,
  MousePointer2,
  Camera,
  CameraOff,
  GripVertical
} from 'lucide-react';
import LandingPage from './pages/LandingPage';
import ClinicDashboard from './pages/ClinicDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import PatientReport from './pages/PatientReport';
import AdminDashboard from './pages/AdminDashboard';
import AdminDetailsPage from './pages/AdminDetailsPage';
import LoginPage from './pages/LoginPage';
import EntryPage from './pages/EntryPage';
import { Language, getTranslation } from './services/i18nService';
import { User, UserRole } from './types';

const { HashRouter, Routes, Route, Link, useLocation, Navigate, useNavigate } = ReactRouterDOM as any;

export type ThemeType = 
  | 'light' | 'dark' | 'auto' | 'high-contrast' | 'monochrome' | 'pastel' | 'neon'
  | 'nature' | 'forest' | 'ocean' | 'sunset' | 'earth' | 'floral'
  | 'healthcare' | 'finance' | 'education' | 'corporate' | 'government' | 'startup'
  | 'ai-futuristic' | 'cyberpunk' | 'glassmorphism' | 'neumorphism' | 'metaverse' | 'holographic'
  | 'gaming' | 'retro' | 'pixel-art' | 'cartoon' | 'comic' | 'kids'
  | 'indian-traditional' | 'festival' | 'minimal-ethnic' | 'rural'
  | 'color-blind' | 'large-text' | 'low-vision' | 'senior-friendly'
  | 'mobile-first' | 'tablet-optimized' | 'desktop-pro' | 'touch-friendly'
  | 'animated' | 'parallax' | '3d' | 'particle' | 'minimal-motion';

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useAuth = () => useContext(AuthContext)!;

const ThemeContext = createContext<{ theme: ThemeType; setTheme: (t: ThemeType) => void } | undefined>(undefined);
export const useTheme = () => useContext(ThemeContext)!;

const LanguageContext = createContext<{ language: Language; setLanguage: (l: Language) => void; t: (key: string) => string } | undefined>(undefined);
export const useLanguage = () => useContext(LanguageContext)!;

const FloatingCamera = () => {
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 20, y: 150 });
  const [isDragging, setIsDragging] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const dragRef = useRef({ offsetX: 0, offsetY: 0 });

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsActive(true);
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      alert("Please allow camera access to use this feature.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragRef.current = {
      offsetX: e.clientX - position.x,
      offsetY: e.clientY - position.y
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setPosition({
        x: e.clientX - dragRef.current.offsetX,
        y: e.clientY - dragRef.current.offsetY
      });
    };

    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div 
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      className={`fixed z-[5000] w-64 transition-shadow duration-300 ${isDragging ? 'shadow-2xl scale-[1.02]' : 'shadow-xl'}`}
    >
      <div className="bg-white/10 backdrop-blur-3xl border border-white/20 rounded-[32px] overflow-hidden flex flex-col shadow-[0_0_30px_rgba(0,0,0,0.5)]">
        <div 
          onMouseDown={handleMouseDown}
          className="p-3 bg-white/5 border-b border-white/10 flex items-center justify-between cursor-grab active:cursor-grabbing select-none"
        >
          <div className="flex items-center gap-2">
            <GripVertical size={14} className="text-white/40" />
            <span className="text-[9px] font-black uppercase tracking-widest text-indigo-400">Bio-Scan Terminal</span>
          </div>
          <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
        </div>

        <div className="aspect-video bg-black relative group">
          {!isActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <CameraOff size={24} className="text-white/20" />
              <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">Sensor Offline</span>
            </div>
          )}
          <video 
            ref={videoRef}
            autoPlay 
            playsInline 
            muted 
            className={`w-full h-full object-cover transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>

        <div className="p-3 grid grid-cols-2 gap-2">
          <button 
            onClick={startCamera}
            disabled={isActive}
            className={`py-2 rounded-xl flex items-center justify-center gap-2 text-[8px] font-black uppercase tracking-widest transition-all ${isActive ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'}`}
          >
            <Camera size={12} /> ON Camera
          </button>
          <button 
            onClick={stopCamera}
            disabled={!isActive}
            className={`py-2 rounded-xl flex items-center justify-center gap-2 text-[8px] font-black uppercase tracking-widest transition-all ${!isActive ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-red-600 text-white hover:bg-red-700 active:scale-95'}`}
          >
            <CameraOff size={12} /> OFF Camera
          </button>
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ onResetEntry }: { onResetEntry: () => void }) => {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const themeGroups: Record<string, { icon: React.ReactNode, themes: ThemeType[] }> = {
    'Core': { icon: <Monitor size={14}/>, themes: ['light', 'dark', 'auto', 'high-contrast'] },
    'Industry': { icon: <Briefcase size={14}/>, themes: ['healthcare', 'finance', 'education', 'corporate', 'government', 'startup'] },
    'Cultural': { icon: <MapPin size={14}/>, themes: ['indian-traditional', 'festival', 'minimal-ethnic', 'rural'] },
    'Accessibility': { icon: <Accessibility size={14}/>, themes: ['color-blind', 'large-text', 'low-vision', 'senior-friendly'] },
    'Next-Gen': { icon: <Cpu size={14}/>, themes: ['ai-futuristic', 'cyberpunk', 'glassmorphism', 'neumorphism', 'metaverse', 'holographic'] },
    'Effects': { icon: <Sparkles size={14}/>, themes: ['animated', 'parallax', '3d', 'particle', 'minimal-motion'] },
    'Creative': { icon: <Ghost size={14}/>, themes: ['gaming', 'retro', 'pixel-art', 'cartoon', 'comic', 'kids'] },
    'Devices': { icon: <Smartphone size={14}/>, themes: ['mobile-first', 'tablet-optimized', 'desktop-pro', 'touch-friendly'] },
    'Natural': { icon: <Trees size={14}/>, themes: ['nature', 'forest', 'ocean', 'sunset', 'earth', 'floral'] }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all border-b themed-surface h-16 flex items-center`}>
      <div className="max-w-7xl mx-auto px-4 w-full flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button onClick={onResetEntry} className="p-2 rounded-xl border themed-border hover:bg-black/5 transition-colors"><ArrowLeft size={18} /></button>
          <Link to="/" className="flex items-center gap-2 font-black italic uppercase tracking-tighter">
            <Stethoscope size={24} className="text-indigo-600" />
            <span className="themed-text">NithinScan<span className="text-indigo-600">AI</span></span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 themed-surface text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-transform border-2">
              <Palette size={16} /> {theme.replace('-', ' ')} <ChevronDown size={14} />
            </button>
            <div className="absolute right-0 top-full mt-2 w-80 themed-surface shadow-2xl p-4 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all z-[100] max-h-[80vh] overflow-y-auto border-2">
              {Object.entries(themeGroups).map(([group, data]) => (
                <div key={group} className="mb-4">
                  <p className="text-[8px] font-black themed-muted uppercase tracking-[0.2em] mb-2 border-b themed-border pb-1 flex items-center gap-2">
                    {data.icon} {group}
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {data.themes.map(t => (
                      <button 
                        key={t} 
                        onClick={() => setTheme(t)} 
                        className={`text-[9px] text-left px-3 py-2 rounded-lg font-bold uppercase transition-all hover:bg-black/5 ${theme === t ? 'themed-accent' : 'themed-text'}`}
                      >
                        {t.replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {user && (
            <div className="flex items-center gap-3 ml-4">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black uppercase tracking-widest themed-text leading-none">{user.fullName}</p>
                <p className="text-[8px] themed-muted font-bold uppercase">{user.role}</p>
              </div>
              <button onClick={handleLogout} className="p-2 themed-muted hover:text-red-500 transition-colors"><LogOut size={18} /></button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const RoleRoute = ({ role, component: Component, darkMode }: { role: UserRole, component: React.ComponentType<any>, darkMode: boolean }) => {
  const { user } = useAuth();
  if (!user || user.role !== role) {
    return <LoginPage darkMode={darkMode} restrictedRole={role} />;
  }
  return <Component darkMode={darkMode} />;
};

export default function App() {
  const [theme, setTheme] = useState<ThemeType>(() => (localStorage.getItem('app_theme') as ThemeType) || 'healthcare');
  const [language, setLanguage] = useState<Language>('en');
  const [hasEntered, setHasEntered] = useState(() => {
    const hash = window.location.hash;
    // If specifically navigating to a role subpage, bypass EntryPage
    return hash !== '' && hash !== '#/';
  });
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('nithin_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const isDarkMode = ['dark', 'cyberpunk', 'ai-futuristic', 'metaverse', 'gaming', 'high-contrast', 'forest', 'ocean', 'sunset', 'earth', 'low-vision', 'parallax', 'particle'].includes(theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  const login = (u: User) => { setUser(u); localStorage.setItem('nithin_current_user', JSON.stringify(u)); };
  const logout = () => { setUser(null); localStorage.removeItem('nithin_current_user'); };
  const t = (key: string) => getTranslation(key, language);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
          <HashRouter>
            <FloatingCamera />
            {!hasEntered ? (
              <EntryPage onEntry={() => setHasEntered(true)} />
            ) : (
              <>
                <Navbar onResetEntry={() => setHasEntered(false)} />
                <main className="pt-16 min-h-screen">
                  <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login/:portal" element={<LoginPage darkMode={isDarkMode} />} />
                    <Route path="/admin" element={<RoleRoute role={UserRole.ADMIN} component={AdminDashboard} darkMode={isDarkMode} />} />
                    <Route path="/clinic" element={<RoleRoute role={UserRole.CLINIC} component={ClinicDashboard} darkMode={isDarkMode} />} />
                    <Route path="/doctor" element={<RoleRoute role={UserRole.DOCTOR} component={DoctorDashboard} darkMode={isDarkMode} />} />
                    <Route path="/patient" element={<RoleRoute role={UserRole.PATIENT} component={PatientDashboard} darkMode={isDarkMode} />} />
                    <Route path="/admin/details" element={<AdminDetailsPage darkMode={isDarkMode} />} />
                    <Route path="/report/:id" element={<PatientReport darkMode={isDarkMode} />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
              </>
            )}
          </HashRouter>
        </LanguageContext.Provider>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}

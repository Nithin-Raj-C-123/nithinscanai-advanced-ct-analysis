
import React, { useState, useEffect } from 'react';
import { reportService } from '../services/reportService';
import { authService } from '../services/authService';
import { MedicalReport, AnalysisStatus, User, UserRole, DoctorSpecialty } from '../types';
import { useAuth } from '../App';
import { 
  Building2, 
  Stethoscope, 
  Users, 
  Eye, 
  CheckCircle, 
  XCircle, 
  UserPlus, 
  ShieldCheck, 
  Phone, 
  Hash, 
  MapPin, 
  ChevronRight, 
  AlertCircle,
  FileText,
  User as UserIcon,
  LayoutGrid,
  Clock,
  Calendar,
  ShieldAlert,
  Info,
  Lock,
  Trash2,
  Save,
  X,
  TrendingUp,
  BarChart3,
  FlaskConical,
  Binary,
  Layers,
  Workflow,
  Zap,
  TrendingDown,
  Activity,
  Award,
  Search
} from 'lucide-react';
import * as ReactRouterDOM from 'react-router-dom';
import AdminDetailsPage from './AdminDetailsPage';
import ValidationPage from './ValidationPage';
import RegulatoryPage from './RegulatoryPage';

const { Link } = ReactRouterDOM as any;

const UserManagementModal = ({ user, onClose, onRefresh, darkMode }: { user: any, onClose: () => void, onRefresh: () => void, darkMode: boolean }) => {
  const [formData, setFormData] = useState({ 
    ...user, 
    password: user.password || '',
    age: user.age || '',
    specialty: user.specialty || DoctorSpecialty.PHYSICIAN
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      authService.updateUser(user.username, {
        ...formData,
        age: parseInt(formData.age)
      });
      setSuccess('Account data updated successfully.');
      setTimeout(() => {
        onRefresh();
        onClose();
      }, 1000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDelete = () => {
    if (window.confirm(`PERMANENT DELETION: Are you sure you want to scrub ${user.fullName} and their associated data from the database? This cannot be undone.`)) {
      authService.deleteUser(user.username);
      onRefresh();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[2100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className={`w-full max-w-2xl p-10 rounded-[44px] border shadow-2xl animate-in zoom-in duration-200 ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'}`}>
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl"><UserIcon size={28}/></div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tighter italic">Terminal Detail</h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Registry Node: {user.username}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><X size={28}/></button>
        </div>

        {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold flex items-center gap-2 border border-red-100"><AlertCircle size={16}/> {error}</div>}
        {success && <div className="mb-6 p-4 bg-green-50 text-green-600 rounded-2xl text-xs font-bold flex items-center gap-2 border border-green-100"><CheckCircle size={16}/> {success}</div>}

        <form onSubmit={handleUpdate} className="grid grid-cols-2 gap-6">
          <div className="col-span-2 md:col-span-1 space-y-1">
            <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">Full Name</label>
            <input type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className={`w-full px-5 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} />
          </div>
          <div className="col-span-2 md:col-span-1 space-y-1">
            <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">Age Reference</label>
            <input type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className={`w-full px-5 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} />
          </div>
          <div className="col-span-2 md:col-span-1 space-y-1">
            <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">Phone Contact</label>
            <input type="text" value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} className={`w-full px-5 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} />
          </div>
          <div className="col-span-2 md:col-span-1 space-y-1">
            <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">Aadhaar ID</label>
            <input type="text" value={formData.aadhaarNumber} onChange={e => setFormData({...formData, aadhaarNumber: e.target.value})} className={`w-full px-5 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} />
          </div>
          
          {user.role === UserRole.DOCTOR && (
            <div className="col-span-2 space-y-1">
              <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">Medical Specialization</label>
              <select value={formData.specialty} onChange={e => setFormData({...formData, specialty: e.target.value as DoctorSpecialty})} className={`w-full px-5 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                {Object.values(DoctorSpecialty).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          )}
          
          <div className="col-span-2 space-y-1">
            <label className="text-[9px] font-black uppercase text-slate-400 px-2 tracking-widest">Address signature</label>
            <textarea value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className={`w-full px-5 py-4 rounded-xl border text-sm font-bold resize-none ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} rows={2} />
          </div>

          <div className="col-span-2 space-y-1 pt-4 border-t border-slate-100 dark:border-slate-800">
            <label className="text-[9px] font-black uppercase text-indigo-600 px-2 tracking-widest">Change Access PIN</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
              <input type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className={`w-full pl-12 pr-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="New Security Pin" />
            </div>
          </div>

          <div className="col-span-2 flex gap-4 pt-8">
            <button type="submit" className="flex-1 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-3 shadow-xl hover:bg-indigo-700 transition-all active:scale-95"><Save size={20}/> Save Changes</button>
            <button type="button" onClick={handleDelete} className="px-10 py-5 bg-red-50 text-red-600 border border-red-100 rounded-2xl font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-3 hover:bg-red-100 transition-all active:scale-90"><Trash2 size={20}/> Delete Permanent</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function AdminDashboard({ darkMode }: { darkMode: boolean }) {
  const { user: currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'details' | 'research' | 'regulatory' | 'registry'>('details');
  const [portalTab, setPortalTab] = useState<UserRole>(UserRole.CLINIC);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [selectedUserForEdit, setSelectedUserForEdit] = useState<any>(null);
  
  // Registration Form State
  const [isCreating, setIsCreating] = useState(false);
  const [regType, setRegType] = useState<UserRole>(UserRole.CLINIC);
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    age: '',
    phoneNumber: '',
    address: '',
    aadhaarNumber: '',
    specialty: DoctorSpecialty.ONCOLOGIST,
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const refreshData = () => {
    setAllUsers(authService.getUsers());
  };

  useEffect(() => {
    refreshData();
  }, [activeTab, portalTab]);

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.username || !formData.fullName || !formData.password || !formData.confirmPassword) {
      return setError('Mandatory security fields are missing.');
    }
    if (formData.password !== formData.confirmPassword) {
      return setError('Verification PIN mismatch.');
    }
    if (!formData.phoneNumber || !/^\d{10}$/.test(formData.phoneNumber)) {
      return setError('Phone must be 10 digits.');
    }
    if (!formData.aadhaarNumber || !/^\d{12}$/.test(formData.aadhaarNumber)) {
      return setError('Aadhaar must be 12 numeric digits.');
    }
    const ageNum = parseInt(formData.age);
    if (isNaN(ageNum) || ageNum < 18) {
      return setError('Age threshold restricted (Min 18).');
    }

    try {
      authService.createUser({
        username: formData.username,
        role: regType,
        fullName: formData.fullName,
        age: ageNum,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        aadhaarNumber: formData.aadhaarNumber,
        specialty: regType === UserRole.DOCTOR ? formData.specialty : undefined,
        password: formData.password
      });

      setSuccess(`${regType} terminal provisioned successfully.`);
      setFormData({
        username: '', fullName: '', age: '', phoneNumber: '', 
        address: '', aadhaarNumber: '', specialty: DoctorSpecialty.ONCOLOGIST, 
        password: '', confirmPassword: ''
      });
      refreshData();
      setIsCreating(false);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const maskAadhaar = (val?: string) => {
    if (!val) return 'XXXX-XXXX-XXXX';
    return `XXXX-XXXX-${val.slice(-4)}`;
  };

  const getFilteredUsers = (role: UserRole) => allUsers.filter(u => u.role === role);

  const renderContent = () => {
    switch (activeTab) {
      case 'details':
        return <AdminDetailsPage darkMode={darkMode} />;
      case 'research':
        return <ValidationPage darkMode={darkMode} />;
      case 'regulatory':
        return <RegulatoryPage darkMode={darkMode} />;
      case 'registry':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
             <div className={`p-12 rounded-[50px] border shadow-2xl overflow-hidden flex flex-col ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 border-b border-slate-100 dark:border-slate-800 pb-10">
                   <div>
                      <h2 className="text-3xl font-black uppercase tracking-tighter italic flex items-center gap-4"><LayoutGrid className="text-indigo-600" size={32} /> Terminal Registry</h2>
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mt-2 italic">Real-time status of all institutional nodes</p>
                   </div>
                   <div className="flex items-center gap-4">
                      <button onClick={() => setIsCreating(true)} className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg">
                        <UserPlus size={16}/> New Terminal
                      </button>
                      <div className="flex bg-slate-50 dark:bg-slate-800 p-2 rounded-[22px] border border-slate-200 dark:border-slate-700">
                        {[UserRole.CLINIC, UserRole.DOCTOR, UserRole.PATIENT].map(role => (
                          <button key={role} onClick={() => setPortalTab(role)} className={`px-10 py-3.5 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all ${portalTab === role ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-md border border-indigo-100' : 'text-slate-400'}`}>
                            {role === UserRole.CLINIC ? '🏥 Clinics' : role === UserRole.DOCTOR ? '👨‍⚕️ Physicians' : '🧑‍🦱 Patients'}
                          </button>
                        ))}
                      </div>
                   </div>
                </div>

                <div className="overflow-x-auto min-h-[450px]">
                   <table className="w-full text-left">
                      <thead className="text-[10px] font-black uppercase text-slate-400 border-b border-slate-50 dark:border-slate-800">
                         <tr>
                            <th className="px-8 py-5">Operator Details</th>
                            {portalTab === UserRole.CLINIC && <th className="px-8 py-5">Signature Location</th>}
                            {portalTab === UserRole.DOCTOR && <th className="px-8 py-5">Specialization</th>}
                            {portalTab === UserRole.PATIENT && <th className="px-8 py-5">Age / Metrics</th>}
                            <th className="px-8 py-5">Aadhaar Ref</th>
                            <th className="px-8 py-5">Temporal Stamp</th>
                            <th className="px-8 py-5 text-center">Manage</th>
                         </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                       {getFilteredUsers(portalTab).length === 0 ? (
                         <tr><td colSpan={6} className="px-8 py-32 text-center text-slate-300 font-black uppercase tracking-[0.5em] opacity-30">Registry Empty</td></tr>
                       ) : (
                         getFilteredUsers(portalTab).map(u => (
                           <tr key={u.username} className="text-xs hover:bg-indigo-50/20 transition-colors">
                              <td className="px-8 py-8">
                                 <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
                                       {portalTab === UserRole.CLINIC ? <Building2 size={24}/> : portalTab === UserRole.DOCTOR ? <Stethoscope size={24}/> : <Users size={24}/>}
                                    </div>
                                    <div>
                                       <p className="font-black text-base uppercase tracking-tight">{u.fullName}</p>
                                       <p className="text-[10px] font-bold text-slate-400 flex items-center gap-1 mt-0.5"><Phone size={11}/> +91 {u.phoneNumber}</p>
                                    </div>
                                 </div>
                              </td>
                              {portalTab === UserRole.CLINIC && <td className="px-8 py-8 font-bold text-slate-600 dark:text-slate-400 italic"><div className="max-w-[200px] truncate"><MapPin size={12} className="inline mr-1.5"/> {u.address || 'Central Registry'}</div></td>}
                              {portalTab === UserRole.DOCTOR && <td className="px-8 py-8"><span className="px-4 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 border border-blue-100 dark:border-blue-800 rounded-xl font-black uppercase text-[9px] tracking-widest">{u.specialty || 'General Physician'}</span></td>}
                              {portalTab === UserRole.PATIENT && <td className="px-8 py-8"><div className="space-y-1"><p className="font-black text-slate-700 dark:text-slate-300">{u.age} Years Old</p><p className="text-[9px] font-black text-indigo-600 uppercase flex items-center gap-1.5"><FileText size={12}/> {reportService.getReportsByPatient(u.username).length} Study Available</p></div></td>}
                              <td className="px-8 py-8 font-mono text-[11px] font-black text-slate-400 italic">{maskAadhaar(u.aadhaarNumber)}</td>
                              <td className="px-8 py-8"><div className="flex flex-col"><span className="font-black text-slate-600 dark:text-slate-400 italic">{new Date(u.createdAt).toLocaleDateString()}</span><span className="text-[9px] font-black uppercase text-slate-300 tracking-tighter">Initialized</span></div></td>
                              <td className="px-8 py-8 text-center">
                                 <button onClick={() => setSelectedUserForEdit(u)} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 hover:text-indigo-600 hover:shadow-lg transition-all active:scale-90 border border-slate-100"><Eye size={20}/></button>
                              </td>
                           </tr>
                         ))
                       )}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pb-32">
      {selectedUserForEdit && <UserManagementModal user={selectedUserForEdit} onClose={() => setSelectedUserForEdit(null)} onRefresh={refreshData} darkMode={darkMode} />}
      
      {isCreating && (
        <div className="fixed inset-0 z-[2200] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className={`w-full max-w-4xl p-10 rounded-[44px] border shadow-2xl relative ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'}`}>
            <button onClick={() => setIsCreating(false)} className="absolute top-8 right-8 p-2 text-slate-400 hover:text-red-500 transition-colors"><X size={28}/></button>
            <div className="flex items-center gap-8 mb-10">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-[24px] flex items-center justify-center shadow-xl shadow-indigo-600/20"><UserPlus size={40} /></div>
              <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter italic text-indigo-600">Provision Node</h2>
                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mt-1">Authorized Clinical Deployment</p>
              </div>
            </div>

            <div className="flex gap-4 mb-10 bg-slate-50 dark:bg-slate-800 p-2 rounded-3xl border border-slate-200 dark:border-slate-700">
               {[UserRole.CLINIC, UserRole.DOCTOR, UserRole.PATIENT].map(role => (
                 <button key={role} onClick={() => { setRegType(role); setError(''); setSuccess(''); }} className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${regType === role ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-md border border-indigo-100' : 'text-slate-400 hover:text-slate-600'}`}>
                   {role === UserRole.CLINIC ? '🏥 Clinic Terminal' : role === UserRole.DOCTOR ? '👨‍⚕️ Physician Node' : '🧑‍🦱 Patient Entity'}
                 </button>
               ))}
            </div>

            {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl flex items-center gap-4 text-xs font-bold border border-red-100 animate-shake"><AlertCircle size={20} /> {error}</div>}
            
            <form onSubmit={handleCreateAccount} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Unique ID (UID)</label>
                 <div className="relative">
                    <Hash className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className={`w-full pl-14 pr-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="operator-id" />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Full Identity Name</label>
                 <div className="relative">
                    <UserIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className={`w-full pl-14 pr-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="Legal Name" />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Age</label>
                 <input type="number" min="18" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className={`w-full px-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="Min 18" />
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Mobile (+91)</label>
                 <div className="relative">
                    <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} className={`w-full pl-14 pr-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="10 Digits" maxLength={10} />
                 </div>
              </div>
              <div className="md:col-span-2 space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Address signature</label>
                 <input type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className={`w-full px-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="Street Address, City, State..." />
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Aadhaar Reference</label>
                 <input type="text" value={formData.aadhaarNumber} onChange={e => setFormData({...formData, aadhaarNumber: e.target.value})} className={`w-full px-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="12 Digit Aadhaar" maxLength={12} />
              </div>
              {regType === UserRole.DOCTOR && (
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Clinical Specialization</label>
                   <select value={formData.specialty} onChange={e => setFormData({...formData, specialty: e.target.value as DoctorSpecialty})} className={`w-full px-6 py-4 rounded-xl border text-sm font-bold appearance-none cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                      {Object.values(DoctorSpecialty).map(s => <option key={s} value={s}>{s}</option>)}
                   </select>
                </div>
              )}
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Initial PIN</label>
                 <input type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className={`w-full px-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="Access Password" />
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3">Verify PIN</label>
                 <input type="password" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} className={`w-full px-6 py-4 rounded-xl border text-sm font-bold ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`} placeholder="Repeat Password" />
              </div>
              <div className="md:col-span-2 pt-6">
                 <button type="submit" className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl flex items-center justify-center gap-4 transition-all active:scale-95 group">
                   Complete Terminal Provisioning <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black mb-2 uppercase italic tracking-tighter themed-text">Institutional Oversight</h1>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-pulse"></div>
            <p className="text-slate-500 font-bold italic text-sm">Authorized Admin: {currentUser?.fullName}</p>
          </div>
        </div>
        
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-[24px] border border-slate-200 dark:border-slate-700 shadow-inner">
           <button onClick={() => setActiveTab('details')} className={`px-8 py-3 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'details' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>
             <TrendingUp size={16}/> Details
           </button>
           <button onClick={() => setActiveTab('research')} className={`px-8 py-3 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'research' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>
             <FlaskConical size={16}/> Research
           </button>
           <button onClick={() => setActiveTab('regulatory')} className={`px-8 py-3 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'regulatory' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>
             <ShieldCheck size={16}/> Regulatory
           </button>
           <button onClick={() => setActiveTab('registry')} className={`px-8 py-3 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'registry' ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}>
             <LayoutGrid size={16}/> Registry
           </button>
        </div>
      </div>

      <div className="space-y-12">
        {renderContent()}
      </div>
    </div>
  );
}

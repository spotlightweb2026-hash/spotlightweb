import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminFetchAllServices, adminDeleteService, adminUploadImage, adminSeedServices } from '../services/api';
import { 
  Plus, Trash2, Edit3, Eye, LogOut, Upload, 
  Loader, LayoutGrid, Zap, Shield, Database, 
  ExternalLink, RefreshCcw, Layers
} from 'lucide-react';
import DashboardSkeleton from '../components/skeletons/DashboardSkeleton';


const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { loadServices(); }, []);

  const loadServices = async () => {
    try { 
      setLoading(true); 
      const res = await adminFetchAllServices(); 
      setServices(res.data.data || []); 
    } catch (err) { 
      console.error("Fetch Error:", err); 
    } finally { 
      setLoading(false); 
    }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete "${name}"? This action is permanent.`)) return;
    try { 
      await adminDeleteService(id); 
      setServices(prev => prev.filter(s => s._id !== id)); 
    } catch (err) { 
      alert('Delete failed: ' + (err.response?.data?.message || "Internal Error")); 
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData(); 
    fd.append('image', file);
    try { 
      setUploading(true); 
      const res = await adminUploadImage(fd); 
      alert('Asset Sync Successful! URL generated.'); 
    } catch (err) { 
      alert('Upload failed.'); 
    } finally { 
      setUploading(false); 
    }
  };

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col font-sans text-slate-800 overflow-x-hidden selection:bg-blue-500/10">
      
      {/* --- TOP NAVIGATION --- */}
      <nav className="sticky top-0 z-50 w-full h-20 bg-white/90 backdrop-blur-lg border-b border-slate-200 px-6 md:px-12 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#1A46B8] rounded-[10px] flex items-center justify-center">
             <Shield className="text-[#FFC300]" size={20} />
          </div>
          <div className="hidden sm:block">
            <h2 className="font-black text-xl tracking-tight leading-none text-slate-800">Spotlight<span className="text-[#1A46B8]">OS</span></h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Admin Control v2.0</p>
          </div>
        </div>
        
        <div className="flex items-center gap-5">
          <div className="hidden md:flex flex-col items-end pr-5 border-r border-slate-200">
            <span className="text-sm font-bold text-slate-700">{admin?.email || 'master@spotlight.com'}</span>
            <span className="text-[10px] font-extrabold text-[#1A46B8] uppercase">System Administrator</span>
          </div>
          <button 
            onClick={handleLogout} 
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-red-600 font-bold text-[10px] uppercase tracking-wide hover:bg-red-600 hover:text-white transition-all border border-red-100"
          >
            <LogOut size={14} />
            <span className="hidden lg:block">Sign Out</span>
          </button>
        </div>
      </nav>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-16">
        {loading ? (
          <DashboardSkeleton />
        ) : (
          <>
            {/* PHASE 1: Header Actions - Centered Header Logic */}
            <div className="flex flex-col items-center text-center gap-6 pb-12 border-b border-slate-100">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900">System Dashboard</h1>
                <p className="text-slate-400 font-medium text-sm max-w-xl leading-relaxed mx-auto text-center">Manage your digital infrastructure and orchestrate high-fidelity service nodes.</p>
              </div>
              
              <div className="flex items-center gap-4 shrink-0">
                <Link 
                  to="/admin/services/new" 
                  className="flex items-center gap-3 px-8 py-3.5 rounded-xl bg-[#1A46B8] text-white font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-500/10 hover:bg-[#12348A] transition-all"
                >
                  <Plus size={16} strokeWidth={4} />
                  New Service
                </Link>
              </div>
            </div>

            {/* PHASE 2: Intelligence Cards (Fixed Spacing) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: 'Total Services', value: services.length, icon: <Layers size={22}/>, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Active Status', value: services.filter(s => s.isActive).length, icon: <Zap size={22}/>, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: 'CDN Assets', value: '128', icon: <Database size={22}/>, color: 'text-amber-600', bg: 'bg-amber-50' }
              ].map((stat) => (
                <div key={stat.label} className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{stat.label}</p>
                    <p className="text-3xl font-black text-slate-900 leading-none">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* PHASE 3: Content Inventory (Table) */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[450px]">
              <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                <div>
                  <h3 className="font-bold text-xl text-slate-800 tracking-tight">Active Infrastructure</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Direct Database Connection: Secure</p>
                </div>
                <div className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-500">
                  Total: <span className="text-slate-900">{services.length} Units</span>
                </div>
              </div>

              <div className="flex-1 overflow-x-auto">
                {services.length === 0 ? (
                  <div className="py-32 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-4">
                        <LayoutGrid size={32} />
                    </div>
                    <h4 className="text-slate-900 font-bold">No Infrastructure Found</h4>
                    <p className="text-slate-400 text-sm mt-1">Initialize your services to populate the dashboard.</p>
                  </div>
                ) : (
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-[11px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">
                        <th className="px-10 py-5">Node Identification</th>
                        <th className="px-10 py-5">Public End-Point</th>
                        <th className="px-10 py-5">Status</th>
                        <th className="px-10 py-5 text-right">Action Protocol</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {services.map(service => (
                        <tr key={service._id} className="group hover:bg-slate-50/50 transition-all">
                          <td className="px-10 py-6">
                            <div className="flex items-center gap-5">
                              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shadow-sm shrink-0">
                                {service.hero?.portraitUrl ? 
                                  <img src={service.hero.portraitUrl} className="w-full h-full object-cover" alt="" /> 
                                  : <div className="w-full h-full flex items-center justify-center text-slate-300"><Layers size={18}/></div>
                                }
                              </div>
                              <div>
                                <p className="font-bold text-slate-900 text-base">{service.name}</p>
                                <p className="text-[10px] text-slate-400 font-mono mt-0.5">SHA: {service._id.slice(-10)}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-10 py-6">
                            <span className="font-mono text-[11px] font-bold text-[#1A46B8] bg-blue-50/80 px-3 py-1.5 rounded-lg border border-blue-100">
                              /{service.slug}
                            </span>
                          </td>
                          <td className="px-10 py-6">
                            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-wider ${service.isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-slate-100 text-slate-500'}`}>
                              <div className={`w-2 h-2 rounded-full ${service.isActive ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-400'}`}></div>
                              {service.isActive ? 'Live' : 'Draft'}
                            </div>
                          </td>
                          <td className="px-10 py-6">
                            <div className="flex items-center justify-end gap-3">
                              <Link title="Preview" to={`/services/${service.slug}`} target="_blank" className="p-2.5 rounded-xl bg-white text-slate-400 hover:text-blue-600 hover:bg-blue-50 border border-slate-200 transition-all"><ExternalLink size={16}/></Link>
                              <Link title="Modify" to={`/admin/services/${service._id}/edit`} className="p-2.5 rounded-xl bg-white text-slate-400 hover:text-blue-600 hover:bg-blue-50 border border-slate-200 transition-all"><Edit3 size={16}/></Link>
                              <button title="Delete" onClick={() => handleDelete(service._id, service.name)} className="p-2.5 rounded-xl bg-white text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 transition-all"><Trash2 size={16}/></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </>
        )}


        {/* PHASE 4: Media Central */}
        <div className="bg-slate-900 rounded-2xl p-10 md:p-12 flex flex-col xl:flex-row items-center justify-between gap-12 shadow-2xl relative overflow-hidden group">
           <div className="relative z-10 text-center xl:text-left">
             <div className="w-12 h-12 bg-[#FFC300] rounded-xl flex items-center justify-center mb-6 mx-auto xl:mx-0">
                <Upload size={20} className="text-slate-900" />
             </div>
             <h3 className="text-2xl font-black text-white tracking-tight">Media Hub & <span className="text-[#FFC300]">Cloud Pipeline</span></h3>
             <p className="text-slate-400 mt-2 text-sm font-medium max-w-lg leading-relaxed">Broadcast assets directly to Cloudinary edge nodes for instant global availability.</p>
           </div>
           
           <label className="relative z-10 flex items-center gap-4 px-10 py-4 bg-[#FFC300] hover:bg-white text-slate-900 font-black text-[10px] uppercase tracking-widest rounded-xl cursor-pointer transition-all active:scale-95 shadow-xl">
             {uploading ? <Loader className="animate-spin" size={16} /> : <Plus size={16} strokeWidth={4} />}
             {uploading ? 'Uploading...' : 'Sync Asset'}
             <input type="file" onChange={handleImageUpload} className="hidden" disabled={uploading} />
           </label>
        </div>
      </main>

      {/* --- PREMIUM FOOTER --- */}
      <footer className="w-full py-12 px-12 border-t border-slate-200 bg-white flex flex-col items-center gap-6 mt-12 shrink-0">
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Network Speed: Optimal</span>
           </div>
           <div className="w-px h-4 bg-slate-200"></div>
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">© 2026 Spotlight Architecture · All Systems Go</p>
        </div>
      </footer>
    </div>
  );
};

export default AdminDashboard;
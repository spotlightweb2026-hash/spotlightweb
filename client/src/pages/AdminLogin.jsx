import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] relative overflow-hidden">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_20%,rgba(26,70,184,0.03),transparent_70%)]"></div>
      </div>

      <div className="w-full max-w-[420px] relative z-10 px-6 py-12 flex flex-col items-center">
        
        {/* Simplified Elite Branding */}
        <div className="flex flex-col items-center text-center mb-10 group">
          <div className="w-16 h-16 bg-[#1A46B8] rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/10 mb-6 transition-all duration-500">
            <span className="text-[#FFC300] text-3xl font-black">✦</span>
          </div>
          <h1 className="text-3xl font-black text-[#0A0A0A] tracking-tighter">
            Spotlight<span className="text-[#1A46B8]">OS</span>
          </h1>
          <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.3em] mt-2">Administrative Control</p>
        </div>

        {/* Authentication Card - Professional Rounding */}
        <div className="w-full bg-white rounded-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.05)] border border-slate-100 p-8 md:p-10">
          <div className="mb-8 text-center">
            <h2 className="text-xl font-bold text-[#0A0A0A] tracking-tight">System Login</h2>
            <p className="text-slate-500 text-xs mt-1 font-medium">Authentication required for OS access.</p>
          </div>
          
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 text-[11px] font-bold rounded-xl px-4 py-3 mb-6 flex items-center justify-center gap-2">
              <div className="w-1 h-1 bg-red-600 rounded-full"></div>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity</label>
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                required 
                placeholder="admin@spotlight.com"
                className="w-full h-14 px-5 rounded-xl border border-slate-100 bg-slate-50/50 text-[#0A0A0A] font-bold focus:bg-white focus:border-[#1A46B8] transition-all outline-none text-sm placeholder:text-slate-300" 
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Access Token</label>
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
                placeholder="••••••••"
                className="w-full h-14 px-5 rounded-xl border border-slate-100 bg-slate-50/50 text-[#0A0A0A] font-bold focus:bg-white focus:border-[#1A46B8] transition-all outline-none text-sm placeholder:text-slate-300" 
              />
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full h-14 bg-[#1A46B8] text-white font-black rounded-xl flex items-center justify-center gap-3 hover:bg-[#12348A] shadow-lg shadow-blue-500/10 transition-all active:scale-[0.98] disabled:opacity-50 group mt-4 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="uppercase tracking-widest text-[10px]">Verify & Proceed</span>
                  <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Minimal Footer */}
        <div className="mt-12 opacity-20">
           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">© 2026 Spotlight Architecture</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
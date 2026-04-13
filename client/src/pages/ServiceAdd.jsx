import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminCreateService } from '../services/api';
import { ArrowLeft, Sparkles, ChevronRight, Loader2 } from 'lucide-react';

const ServiceAdd = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    isActive: true,
    // Initialize hero with defaults to satisfy backend requirements for required fields if any
    hero: {
      headlineHtml: '<h1>New Elite Experience</h1>',
      bodyHtml: '<p>Define your destiny.</p>',
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await adminCreateService({ name: formData.name, slug: formData.slug, isActive: formData.isActive });
      alert('Service Node deployed successfully!');
      // Redirect to the dashboard or edit page
      navigate('/admin/dashboard');
    } catch (err) {
      console.error('Full Error:', err);
      const msg = err.response?.data?.message || err.message;
      alert('Creation failed: ' + msg);
    } finally {
      setLoading(false);
    }
  };

  const updateSlug = (name) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setFormData(prev => ({ ...prev, name, slug }));
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col items-center justify-center p-6" style={{ cursor: 'none' }}>
      <div className="w-full max-w-2xl space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Header Logic - Professional & Centered */}
        <div className="text-center space-y-4">
          <div className="inline-flex p-3 bg-blue-50 rounded-xl text-[#1A46B8] mb-2">
            <Sparkles size={24} />
          </div>
          <h1 className="font-display font-black text-3xl text-gray-900 tracking-tight">System Node Deployment</h1>
          <p className="text-gray-400 font-medium text-sm max-w-xs mx-auto">Initialize the core infrastructure for your next high-fidelity service experience.</p>
        </div>

        {/* Form Logic - Reduced Rounding */}
        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/40 space-y-6">
          <div className="space-y-5">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Internal Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => updateSlug(e.target.value)}
                required
                placeholder="e.g. Masterclass Elite"
                className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-gray-900 placeholder:text-gray-300"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Node Identifier (Slug)</label>
              <div className="relative group">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 font-bold text-sm pointer-events-none transition-colors group-focus-within:text-[#1A46B8]">/</span>
                <input 
                  type="text" 
                  value={formData.slug}
                  onChange={e => setFormData({ ...formData, slug: e.target.value })}
                  required
                  style={{ paddingLeft: '28px' }}
                  placeholder="masterclass"
                  className="w-full pr-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-gray-900 placeholder:text-gray-200"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center gap-3">
             <button 
               type="button"
               onClick={() => navigate('/admin/dashboard')}
               className="flex-1 px-6 py-4 bg-gray-50 text-gray-500 font-bold text-sm rounded-xl hover:bg-gray-100 transition-all active:scale-[0.98]"
             >
                Cancel
             </button>
             <button 
               type="submit"
               disabled={loading}
               className="flex-[2] flex items-center justify-center gap-2 px-6 py-4 bg-[#1A46B8] text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/10 hover:shadow-blue-600/20 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
             >
               {loading ? <Loader2 className="animate-spin" size={18} /> : <>Deploy Node <ChevronRight size={18} /></>}
             </button>
          </div>
        </form>

        <p className="text-center text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">
           Phase 1: Environment Initialization
        </p>
      </div>
    </div>
  );
};

export default ServiceAdd;

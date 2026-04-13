import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminFetchServiceById, adminUpdateService, adminUploadImage } from '../services/api';
import { 
  ArrowLeft, Save, Upload, Plus, Trash2, Layout, User, 
  Sparkles, Shield, Rocket, HelpCircle, MessageSquare,
  Settings, Image as ImageIcon, CheckCircle, AlertCircle
} from 'lucide-react';

const ServiceEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Hero');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [uploading, setUploading] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    isActive: true,
    hero: {
      headlineHtml: '',
      bodyHtml: '',
      eyebrowText: '',
      eyebrowIcon: 'sparkles',
      btnText: 'Apply Now',
      statusChipText: '',
      portraitUrl: '',
      floatingIcons: []
    },
    comparison: {
      titleHtml: '',
      leftTraits: [],
      rightTraits: [],
      leftAnnotation: '',
      rightAnnotation: '',
      centerImgUrl: '',
      floatingCenterIcons: []
    },
    philosophy: {
      titleHtml: '',
      introText: '',
      cards: []
    },
    painPoints: {
      titleHtml: '',
      cards: [],
      banner: { icon: 'users-2', title: '', body: '' }
    },
    authority: {
      eyebrowText: '',
      eyebrowIcon: 'award',
      quoteHtml: '',
      accentText: '',
      shieldIcon: 'shield-check',
      items: []
    },
    cta: {
      portraitUrl: '',
      badge: '',
      titleHtml: '',
      body: '',
      subHeading: '',
      btnText: ''
    }
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await adminFetchServiceById(id);
        setFormData(res.data.data);
      } catch (err) {
        alert('Failed to load service');
      } finally {
        setFetching(false);
      }
    };
    loadData();
  }, [id]);

  const handleImageUpload = async (e, path) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    setUploading(path);
    try {
      const res = await adminUploadImage(fd);
      const keys = path.split('.');
      setFormData(prev => {
        const newData = { ...prev };
        let current = newData;
        for (let i = 0; i < keys.length - 1; i++) {
          current = current[keys[i]];
        }
        current[keys[keys.length - 1]] = res.data.url;
        return newData;
      });
    } catch (err) {
      alert('Upload failed');
    } finally {
      setUploading(null);
    }
  };

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await adminUpdateService(id, formData);
      alert('Updated successfully');
    } catch (err) {
      alert('Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center font-display font-black text-gray-200">Syncing Infrastructure...</div>;

  const tabs = ['Infrastructure', 'Hero', 'Comparison', 'Philosophy', 'Pain Points', 'Authority', 'CTA'];

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-40">
      {/* Premium Header */}
      <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/admin/dashboard')} className="p-3 hover:bg-gray-50 rounded-2xl transition-all border border-transparent hover:border-gray-100 group">
            <ArrowLeft size={20} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
          </button>
          <div>
            <h1 className="font-display font-black text-xl text-gray-900">Refine: {formData.name}</h1>
            <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">ID: {id} · Active: {formData.isActive ? 'YES' : 'NO'}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleUpdate}
            disabled={loading}
            className="flex items-center gap-2 px-10 py-4 bg-[#1A46B8] text-white font-bold text-sm rounded-2xl shadow-xl shadow-blue-600/20 hover:shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? 'Propagating...' : <><Save size={18} /> Deploy Changes</>}
          </button>
        </div>
      </header>

      <main className="max-w-full px-16 mt-12 grid grid-cols-[320px_1fr] gap-16">
        {/* Sidebar Nav */}
        <aside className="space-y-2 sticky top-36 h-fit">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm transition-all ${
                activeTab === tab 
                ? 'bg-[#1A46B8] text-white shadow-lg shadow-blue-600/20' 
                : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab === 'Infrastructure' && <Settings size={18} />}
              {tab === 'Hero' && <Sparkles size={18} />}
              {tab === 'Comparison' && <Rocket size={18} />}
              {tab === 'Philosophy' && <CheckCircle size={18} />}
              {tab === 'Pain Points' && <AlertCircle size={18} />}
              {tab === 'Authority' && <Shield size={18} />}
              {tab === 'CTA' && <MessageSquare size={18} />}
              {tab}
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <div className="space-y-12">
          {activeTab === 'Infrastructure' && (
            <section className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in duration-500">
              <h2 className="font-display font-black text-2xl text-gray-900 mb-8">Infrastructure Config</h2>
              <div className="grid grid-cols-2 gap-8">
                <Input label="Display Name" value={formData.name} onChange={v => setFormData({...formData, name: v})} />
                <Input label="Slug (URL)" value={formData.slug} onChange={v => setFormData({...formData, slug: v})} />
                <Toggle label="Status" value={formData.isActive} onChange={v => setFormData({...formData, isActive: v})} />
              </div>
            </section>
          )}

          {activeTab === 'Hero' && (
            <section className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in duration-500 space-y-10">
              <h2 className="font-display font-black text-2xl text-gray-900">Hero Experience</h2>
              <div className="grid grid-cols-2 gap-8">
                <ImageUpload label="Portrait Asset" url={formData.hero.portraitUrl} onUpload={e => handleImageUpload(e, 'hero.portraitUrl')} uploading={uploading === 'hero.portraitUrl'} />
                <div className="space-y-6">
                   <Textarea label="Headline (HTML)" value={formData.hero.headlineHtml} onChange={v => setFormData({...formData, hero: {...formData.hero, headlineHtml: v}})} />
                   <Textarea label="Body Text (HTML)" value={formData.hero.bodyHtml} onChange={v => setFormData({...formData, hero: {...formData.hero, bodyHtml: v}})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                 <Input label="Eyebrow Text" value={formData.hero.eyebrowText} onChange={v => setFormData({...formData, hero: {...formData.hero, eyebrowText: v}})} />
                 <Input label="Button Text" value={formData.hero.btnText} onChange={v => setFormData({...formData, hero: {...formData.hero, btnText: v}})} />
              </div>
            </section>
          )}

          {activeTab === 'Comparison' && (
             <section className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in duration-500 space-y-10">
                <h2 className="font-display font-black text-2xl text-gray-900">Comparison Logic</h2>
                <Input label="Section Title (HTML)" value={formData.comparison.titleHtml} onChange={v => setFormData({...formData, comparison: {...formData.comparison, titleHtml: v}})} />
                <div className="grid grid-cols-2 gap-8">
                   <TraitEditor label="Left Column (Noise)" traits={formData.comparison.leftTraits} onChange={v => setFormData({...formData, comparison: {...formData.comparison, leftTraits: v}})} />
                   <div className="space-y-8">
                      <ImageUpload label="Center Focus Image" url={formData.comparison.centerImgUrl} onUpload={e => handleImageUpload(e, 'comparison.centerImgUrl')} uploading={uploading === 'comparison.centerImgUrl'} />
                      <TraitEditor label="Right Column (Signal)" traits={formData.comparison.rightTraits} onChange={v => setFormData({...formData, comparison: {...formData.comparison, rightTraits: v}})} />
                   </div>
                </div>
             </section>
          )}

          {activeTab === 'Philosophy' && (
            <section className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in duration-500 space-y-10">
              <h2 className="font-display font-black text-2xl text-gray-900">Philosophy DNA</h2>
              <div className="grid grid-cols-2 gap-8">
                <Textarea label="Title (HTML)" value={formData.philosophy.titleHtml} onChange={v => setFormData({...formData, philosophy: {...formData.philosophy, titleHtml: v}})} />
                <Textarea label="Intro Text" value={formData.philosophy.introText} onChange={v => setFormData({...formData, philosophy: {...formData.philosophy, introText: v}})} />
              </div>
              <PhilosophyCardEditor cards={formData.philosophy.cards} onChange={v => setFormData({...formData, philosophy: {...formData.philosophy, cards: v}})} onUpload={handleImageUpload} uploading={uploading} />
            </section>
          )}

          {activeTab === 'Pain Points' && (
            <section className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in duration-500 space-y-10">
              <h2 className="font-display font-black text-2xl text-gray-900">Psychological Triggers (Pain Points)</h2>
              <Textarea label="Section Title (HTML)" value={formData.painPoints.titleHtml} onChange={v => setFormData({...formData, painPoints: {...formData.painPoints, titleHtml: v}})} />
              <PainCardEditor cards={formData.painPoints.cards} onChange={v => setFormData({...formData, painPoints: {...formData.painPoints, cards: v}})} />
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-6">
                 <h3 className="font-bold text-gray-400 text-[10px] uppercase tracking-widest">Banner Configuration</h3>
                 <div className="grid grid-cols-3 gap-6">
                    <Input label="Icon" value={formData.painPoints.banner.icon} onChange={v => setFormData({...formData, painPoints: {...formData.painPoints, banner: {...formData.painPoints.banner, icon: v}}})} />
                    <Input label="Title" value={formData.painPoints.banner.title} onChange={v => setFormData({...formData, painPoints: {...formData.painPoints, banner: {...formData.painPoints.banner, title: v}}})} />
                    <Input label="Body" value={formData.painPoints.banner.body} onChange={v => setFormData({...formData, painPoints: {...formData.painPoints, banner: {...formData.painPoints.banner, body: v}}})} />
                 </div>
              </div>
            </section>
          )}

          {activeTab === 'Authority' && (
            <section className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in duration-500 space-y-10">
              <h2 className="font-display font-black text-2xl text-gray-900">Authority & Proof</h2>
              <div className="grid grid-cols-2 gap-8">
                <Input label="Eyebrow Text" value={formData.authority.eyebrowText} onChange={v => setFormData({...formData, authority: {...formData.authority, eyebrowText: v}})} />
                <Input label="Eyebrow Icon" value={formData.authority.eyebrowIcon} onChange={v => setFormData({...formData, authority: {...formData.authority, eyebrowIcon: v}})} />
              </div>
              <div className="grid grid-cols-2 gap-8">
                <Textarea label="Quote (HTML)" value={formData.authority.quoteHtml} onChange={v => setFormData({...formData, authority: {...formData.authority, quoteHtml: v}})} />
                <Input label="Accent Text" value={formData.authority.accentText} onChange={v => setFormData({...formData, authority: {...formData.authority, accentText: v}})} />
              </div>
              <AuthorityItemEditor items={formData.authority.items} onChange={v => setFormData({...formData, authority: {...formData.authority, items: v}})} />
            </section>
          )}

          {activeTab === 'CTA' && (
            <section className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in duration-500 space-y-10">
              <h2 className="font-display font-black text-2xl text-gray-900">The Ultimate Close (CTA)</h2>
              <div className="grid grid-cols-2 gap-8">
                <ImageUpload label="Portrait Asset" url={formData.cta.portraitUrl} onUpload={e => handleImageUpload(e, 'cta.portraitUrl')} uploading={uploading === 'cta.portraitUrl'} />
                <div className="space-y-6">
                   <Input label="Badge Text" value={formData.cta.badge} onChange={v => setFormData({...formData, cta: {...formData.cta, badge: v}})} />
                   <Input label="Sub-Heading" value={formData.cta.subHeading} onChange={v => setFormData({...formData, cta: {...formData.cta, subHeading: v}})} />
                   <Input label="Button Text" value={formData.cta.btnText} onChange={v => setFormData({...formData, cta: {...formData.cta, btnText: v}})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <Textarea label="Headline (HTML)" value={formData.cta.titleHtml} onChange={v => setFormData({...formData, cta: {...formData.cta, titleHtml: v}})} />
                <Textarea label="Body Text" value={formData.cta.body} onChange={v => setFormData({...formData, cta: {...formData.cta, body: v}})} />
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

/* --- UI Helper Components --- */

const Input = ({ label, value, onChange }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={e => onChange(e.target.value)}
      className="w-full px-6 py-4 rounded-2xl border border-gray-50 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-bold text-sm"
    />
  </div>
);

const Textarea = ({ label, value, onChange }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
    <textarea 
      value={value} 
      onChange={e => onChange(e.target.value)}
      className="w-full h-32 px-6 py-4 rounded-2xl border border-gray-50 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-bold text-sm resize-none"
    />
  </div>
);

const Toggle = ({ label, value, onChange }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
    <button 
      onClick={() => onChange(!value)}
      className={`w-16 h-8 rounded-full transition-all relative ${value ? 'bg-green-500' : 'bg-gray-200'}`}
    >
      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${value ? 'left-9' : 'left-1'}`} />
    </button>
  </div>
);

const ImageUpload = ({ label, url, onUpload, uploading }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
    <div className="relative group aspect-video rounded-3xl border-2 border-dashed border-gray-100 bg-gray-50 overflow-hidden flex items-center justify-center">
       {url ? <img src={url} alt="" className="w-full h-full object-cover" /> : <ImageIcon size={32} className="text-gray-200" />}
       <input type="file" onChange={onUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
       {uploading && <div className="absolute inset-0 bg-white/60 backdrop-blur-md flex items-center justify-center"><Loader2 className="animate-spin text-[#1A46B8]" /></div>}
    </div>
  </div>
);

const TraitEditor = ({ label, traits, onChange }) => {
  const addTrait = () => onChange([...traits, { icon: 'zap', title: '', body: '' }]);
  const removeTrait = (i) => onChange(traits.filter((_, idx) => idx !== i));
  const updateTrait = (i, field, val) => {
    const next = [...traits];
    next[i] = { ...next[i], [field]: val };
    onChange(next);
  };

  return (
    <div className="space-y-4">
       <div className="flex items-center justify-between">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
          <button onClick={addTrait} className="p-1 hover:bg-blue-50 text-[#1A46B8] rounded-lg transition-all"><Plus size={16} /></button>
       </div>
       {traits.map((t, i) => (
          <div key={i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-3 relative group">
             <button onClick={() => removeTrait(i)} className="absolute -top-2 -right-2 p-1.5 bg-white border border-red-50 text-red-400 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50"><Trash2 size={12} /></button>
             <div className="grid grid-cols-[40px_1fr] gap-3">
                <input value={t.icon} onChange={e => updateTrait(i, 'icon', e.target.value)} className="w-full h-10 bg-white rounded-xl border border-gray-100 text-center font-bold text-xs" />
                <input value={t.title} onChange={e => updateTrait(i, 'title', e.target.value)} placeholder="Title" className="w-full h-10 bg-white rounded-xl border border-gray-100 px-4 font-bold text-xs" />
             </div>
             <textarea value={t.body} onChange={e => updateTrait(i, 'body', e.target.value)} placeholder="Description" className="w-full h-20 bg-white rounded-xl border border-gray-100 p-4 font-medium text-xs resize-none" />
          </div>
       ))}
    </div>
  );
};

const PhilosophyCardEditor = ({ cards, onChange, onUpload, uploading }) => {
  const addCard = () => onChange([...cards, { num: '01', icon: 'hexagon', title: '', body: '', tag: '' }]);
  const removeCard = (i) => onChange(cards.filter((_, idx) => idx !== i));
  const updateCard = (i, field, val) => {
    const next = [...cards];
    next[i] = { ...next[i], [field]: val };
    onChange(next);
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Philosophy Cards</label>
          <button onClick={addCard} className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#1A46B8] rounded-xl font-bold text-xs hover:bg-blue-100 transition-all"><Plus size={16} /> Add Card</button>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((c, i) => (
            <div key={i} className="p-8 bg-gray-50 rounded-2xl border border-gray-100 space-y-6 relative group">
                <button onClick={() => removeCard(i)} className="absolute top-4 right-4 p-2 bg-white border border-red-50 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 shadow-sm"><Trash2 size={14} /></button>
                <div className="grid grid-cols-[60px_1fr] gap-4">
                   <Input label="# Num" value={c.num} onChange={v => updateCard(i, 'num', v)} />
                   <Input label="Icon" value={c.icon} onChange={v => updateCard(i, 'icon', v)} />
                </div>
                <Input label="Tag / Area" value={c.tag} onChange={v => updateCard(i, 'tag', v)} />
                <Input label="Title" value={c.title} onChange={v => updateCard(i, 'title', v)} />
                <ImageUpload label="Blueprint Asset / Portrait" url={c.portraitUrl} onUpload={e => onUpload(e, `philosophy.cards.${i}.portraitUrl`)} uploading={uploading === `philosophy.cards.${i}.portraitUrl`} />
                <Textarea label="Body" value={c.body} onChange={v => updateCard(i, 'body', v)} />
             </div>
          ))}
       </div>
    </div>
  );
};

const PainCardEditor = ({ cards, onChange }) => {
  const addCard = () => onChange([...cards, { badge: 'Pattern 01', icon: 'zap', title: '', body: '' }]);
  const removeCard = (i) => onChange(cards.filter((_, idx) => idx !== i));
  const updateCard = (i, field, val) => {
    const next = [...cards];
    next[i] = { ...next[i], [field]: val };
    onChange(next);
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Pain Point Cards</label>
          <button onClick={addCard} className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#1A46B8] rounded-xl font-bold text-xs hover:bg-blue-100 transition-all"><Plus size={16} /> Add Pain Point</button>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((c, i) => (
            <div key={i} className="p-8 bg-gray-50 rounded-2xl border border-gray-100 space-y-6 relative group">
                <button onClick={() => removeCard(i)} className="absolute top-4 right-4 p-2 bg-white border border-red-50 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 shadow-sm"><Trash2 size={14} /></button>
                <div className="grid grid-cols-2 gap-4">
                   <Input label="Badge" value={c.badge} onChange={v => updateCard(i, 'badge', v)} />
                   <Input label="Icon" value={c.icon} onChange={v => updateCard(i, 'icon', v)} />
                </div>
                <Input label="Title" value={c.title} onChange={v => updateCard(i, 'title', v)} />
                <Textarea label="Body Text" value={c.body} onChange={v => updateCard(i, 'body', v)} />
             </div>
          ))}
       </div>
    </div>
  );
};

const AuthorityItemEditor = ({ items, onChange }) => {
  const addItem = () => onChange([...items, { title: '', body: '' }]);
  const removeItem = (i) => onChange(items.filter((_, idx) => idx !== i));
  const updateItem = (i, field, val) => {
    const next = [...items];
    next[i] = { ...next[i], [field]: val };
    onChange(next);
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Authority Items</label>
          <button onClick={addItem} className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#1A46B8] rounded-xl font-bold text-xs hover:bg-blue-100 transition-all"><Plus size={16} /> Add Item</button>
       </div>
       {items.map((it, i) => (
          <div key={i} className="p-8 bg-gray-50 rounded-2xl border border-gray-100 space-y-6 relative group">
             <button onClick={() => removeItem(i)} className="absolute top-4 right-4 p-2 bg-white border border-red-50 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 shadow-sm"><Trash2 size={14} /></button>
             <Input label="Item Title" value={it.title} onChange={v => updateItem(i, 'title', v)} />
             <Textarea label="Item Body" value={it.body} onChange={v => updateItem(i, 'body', v)} />
          </div>
       ))}
    </div>
  );
};

const Loader2 = ({ className, size = 24 }) => <Plus className={`${className} animate-spin`} size={size} />; 

export default ServiceEdit;

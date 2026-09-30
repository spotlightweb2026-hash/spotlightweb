import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminFetchAllBlogs, adminUpdateBlog, adminUploadImage } from '../services/api';
import { ArrowLeft, BookOpen, ChevronRight, Loader2, Save, Upload, Trash2, Image as ImageIcon } from 'lucide-react';

const BlogEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    contentHtml: '',
    category: 'Strategy',
    coverImage: '',
    readTime: 5,
    tags: [],
    author: {
      name: 'Spotlight AI',
      role: 'Intelligence Engine',
      avatar: ''
    },
    isActive: true,
  });

  useEffect(() => {
    const loadBlog = async () => {
      try {
        const res = await adminFetchAllBlogs();
        const blog = res.data.data.find(b => b._id === id);
        if (blog) {
          setFormData({
            title: blog.title,
            slug: blog.slug,
            excerpt: blog.excerpt,
            contentHtml: blog.contentHtml,
            category: blog.category,
            coverImage: blog.coverImage,
            readTime: blog.readTime || 5,
            tags: blog.tags || [],
            author: blog.author || { name: 'Spotlight AI', role: 'Intelligence Engine', avatar: '' },
            isActive: blog.isActive,
          });
        }
      } catch (err) {
        console.error("Load Error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadBlog();
  }, [id]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const fd = new FormData();
    fd.append('image', file);
    
    try {
      setUploading(true);
      const res = await adminUploadImage(fd);
      setFormData(prev => ({ ...prev, coverImage: res.data.url }));
      alert('Image synced to cloud successfully!');
    } catch (err) {
      alert('Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminUpdateBlog(id, formData);
      alert('Blog post updated successfully!');
      navigate('/admin/dashboard');
    } catch (err) {
      alert('Update failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-slate-300 animate-pulse">SYNCHRONIZING DATA...</div>;

  return (
    <div className="min-h-screen bg-[#FDFDFD] py-20 px-6 flex flex-col items-center">
      <div className="w-full max-w-3xl space-y-10">
        
        <button 
          onClick={() => navigate('/admin/dashboard')}
          className="flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors font-bold uppercase tracking-widest text-[10px]"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </button>

        <div className="text-center space-y-4">
          <div className="inline-flex p-3 bg-blue-50 rounded-xl text-[#1A46B8] mb-2">
            <BookOpen size={24} />
          </div>
          <h1 className="font-display font-black text-3xl text-gray-900 tracking-tight">Modify Intelligence</h1>
          <p className="text-gray-400 font-medium text-sm max-w-xs mx-auto">Update and refine your strategic broadcasts.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/40 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Post Title</label>
              <input 
                type="text" 
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-gray-900"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">URL Identifier (Slug)</label>
              <input 
                type="text" 
                value={formData.slug}
                onChange={e => setFormData({ ...formData, slug: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-mono text-xs font-bold text-blue-600"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Category</label>
              <div className="space-y-3">
                <select 
                  value={formData.category}
                  onChange={e => {
                    if (e.target.value === 'ADD_NEW') {
                      setFormData({ ...formData, category: '' });
                    } else {
                      setFormData({ ...formData, category: e.target.value });
                    }
                  }}
                  className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-gray-900"
                >
                  {['Strategy', 'Design', 'Psychology', 'Technology'].includes(formData.category) || formData.category === '' ? (
                    <>
                      <option value="Strategy">Strategy</option>
                      <option value="Design">Design</option>
                      <option value="Psychology">Psychology</option>
                      <option value="Technology">Technology</option>
                    </>
                  ) : (
                    <option value={formData.category}>{formData.category}</option>
                  )}
                  <option value="ADD_NEW" className="text-blue-600 font-bold">+ Add New Category</option>
                </select>

                {!['Strategy', 'Design', 'Psychology', 'Technology'].includes(formData.category) && (
                  <input 
                    type="text"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Enter Custom Category..."
                    className="w-full px-5 py-3 rounded-xl border border-blue-100 bg-blue-50/20 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-[#1A46B8] text-sm animate-in slide-in-from-top-2 duration-300"
                    autoFocus
                  />
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Short Excerpt (Cards)</label>
              <textarea 
                value={formData.excerpt}
                onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                required
                rows="2"
                className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-medium text-gray-700"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Estimated Read Time (Mins)</label>
              <input 
                type="number" 
                value={formData.readTime}
                onChange={e => setFormData({ ...formData, readTime: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-gray-900"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Tags (Comma Separated)</label>
              <input 
                type="text" 
                value={formData.tags.join(', ')}
                onChange={e => setFormData({ ...formData, tags: e.target.value.split(',').map(t => t.trim()).filter(t => t !== '') })}
                placeholder="Strategy, Insight, Digital"
                className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-gray-900"
              />
            </div>

            <div className="md:col-span-2 border-t border-gray-100 pt-8 mt-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                Author Intelligence Profile
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Author Name</label>
                  <input 
                    type="text" 
                    value={formData.author.name}
                    onChange={e => setFormData({ ...formData, author: { ...formData.author, name: e.target.value } })}
                    placeholder="Spotlight AI"
                    className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-gray-900"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Author Role</label>
                  <input 
                    type="text" 
                    value={formData.author.role}
                    onChange={e => setFormData({ ...formData, author: { ...formData.author, role: e.target.value } })}
                    placeholder="Intelligence Engine"
                    className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-semibold text-gray-900"
                  />
                </div>

                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Author Avatar</label>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 overflow-hidden shrink-0 shadow-inner flex items-center justify-center">
                      {formData.author.avatar ? (
                        <img src={formData.author.avatar} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-300">
                          <ImageIcon size={20} />
                        </div>
                      )}
                    </div>
                    <label className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all group">
                      <Upload size={16} className="text-slate-400 group-hover:text-blue-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-600">Sync Avatar</span>
                      <input 
                        type="file" 
                        onChange={async (e) => {
                          const file = e.target.files[0];
                          if (!file) return;
                          const fd = new FormData();
                          fd.append('image', file);
                          try {
                            const res = await adminUploadImage(fd);
                            setFormData({ ...formData, author: { ...formData.author, avatar: res.data.url } });
                            alert('Avatar synced!');
                          } catch (err) { alert('Upload failed'); }
                        }} 
                        className="hidden" 
                        accept="image/*" 
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Cover Image Asset</label>
              <div className="flex items-center gap-4">
                <label className="flex-1 flex items-center justify-center gap-3 px-6 py-10 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all group">
                  {uploading ? (
                    <Loader2 className="animate-spin text-blue-600" size={24} />
                  ) : formData.coverImage ? (
                    <div className="flex items-center gap-3">
                      <img src={formData.coverImage} className="w-16 h-16 rounded-lg object-cover shadow-md" alt="Preview" />
                      <span className="text-xs font-bold text-blue-600">Change Image</span>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="mx-auto mb-2 text-slate-300 group-hover:text-blue-500 transition-colors" size={24} />
                      <span className="text-xs font-bold text-slate-400 group-hover:text-slate-600 uppercase tracking-widest">Upload Key Visual</span>
                    </div>
                  )}
                  <input type="file" onChange={handleImageUpload} className="hidden" accept="image/*" disabled={uploading} />
                </label>
                
                {formData.coverImage && (
                  <button 
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, coverImage: '' }))}
                    className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Content (HTML Support)</label>
                <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">Supported: p, h2, ul, li, blockquote</span>
              </div>
              <textarea 
                value={formData.contentHtml}
                onChange={e => setFormData({ ...formData, contentHtml: e.target.value })}
                required
                rows="18"
                className="w-full px-5 py-5 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-[#1A46B8] transition-all outline-none font-mono text-sm text-gray-700 leading-relaxed shadow-inner"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center gap-3">
             <button 
               type="submit"
               disabled={saving}
               className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#1A46B8] text-white font-bold text-sm rounded-xl shadow-lg hover:bg-blue-700 transition-all disabled:opacity-70"
             >
               {saving ? <Loader2 className="animate-spin" size={18} /> : <><Save size={18} /> Save Changes</>}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogEdit;

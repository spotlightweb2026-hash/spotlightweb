import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchBlogBySlug } from '../../services/api';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Clock, Calendar, ArrowLeft, Facebook, Twitter, Linkedin } from 'lucide-react';
import '../../components/blog/blog.css';

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlog = async () => {
      try {
        const res = await fetchBlogBySlug(slug);
        setBlog(res.data.data);
      } catch (err) {
        console.error("Error loading blog detail:", err);
      } finally {
        setLoading(false);
      }
    };
    loadBlog();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
           <div className="w-10 h-10 border-2 border-slate-200 border-t-[#1A46B8] rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-20 px-6 text-center">
          <h2 className="text-2xl font-black text-slate-800">Post Not Found</h2>
          <p className="text-slate-500 mt-2">The requested article could not be located.</p>
          <button onClick={() => navigate('/blog')} className="mt-6 text-[#1A46B8] font-bold flex items-center gap-2 hover:gap-3 transition-all"><ArrowLeft size={18}/> Back to Journal</button>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-detail-final selection:bg-blue-50">
      <Navbar />
      
      <main className="pt-24 md:pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-[900px]">
          
          {/* 1. Category Pill */}
          <div className="mb-6">
             <span className="bg-red-50 text-red-500 text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full border border-red-100/50">
                {blog.category}
             </span>
          </div>

          {/* 2. Title */}
          <h1 className="text-3xl md:text-5xl font-black text-[#0A0A0A] leading-[1.15] mb-8 tracking-tight">
            {blog.title}
          </h1>

          {/* 3. Meta Data Section */}
          <div className="border-y border-slate-100 py-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-900 flex items-center justify-center shrink-0">
                   {blog.author?.avatar ? (
                     <img src={blog.author.avatar} alt={blog.author.name} className="w-full h-full object-cover" />
                   ) : (
                     <div className="text-white font-black text-lg">{blog.author?.name?.charAt(0)}</div>
                   )}
                </div>
                <div className="text-left">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Written By</p>
                   <p className="text-sm font-black text-slate-800">{blog.author?.name || 'Spotlight Team'}</p>
                </div>
             </div>

             <div className="flex items-center gap-8 text-[11px] font-bold text-slate-400">
                <div className="flex items-center gap-2">
                   <Calendar size={14} className="text-red-400" />
                   <span>{new Date(blog.publishedAt || Date.now()).toLocaleDateString('en-US', { day: 'numeric', month: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2">
                   <Clock size={14} className="text-red-400" />
                   <span>{blog.readTime || 5} min read</span>
                </div>
             </div>
          </div>

          {/* 4. Featured Image */}
          <div className="mb-12">
             <div className="rounded-3xl overflow-hidden shadow-sm">
                <img 
                  src={blog.coverImage} 
                  alt={blog.title} 
                  className="w-full h-auto object-cover"
                />
             </div>
          </div>

          {/* 5. Article Content */}
          <div 
            className="article-content mb-20"
            dangerouslySetInnerHTML={{ __html: blog.contentHtml }} 
          />

          {/* 6. Footer: Tags & Share */}
          <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
             <div className="flex items-center gap-4">
                <span className="text-[11px] font-black text-slate-900 uppercase tracking-[0.15em]">Tags:</span>
                <div className="flex flex-wrap gap-3">
                   {blog.tags && blog.tags.length > 0 ? (
                     blog.tags.map((tag, idx) => (
                       <div key={idx} className="bg-[#F0F5FF] text-[#1A46B8] text-[10px] font-bold px-4 py-2 rounded-full border border-[#D0E0FF] transition-colors cursor-default">
                          {tag}
                       </div>
                     ))
                   ) : (
                     <div className="bg-[#F0F5FF] text-[#1A46B8] text-[10px] font-bold px-4 py-2 rounded-full border border-[#D0E0FF] transition-colors cursor-default">
                        {blog.category}
                     </div>
                   )}
                </div>
             </div>

             <div className="flex items-center gap-5">
                <span className="text-[11px] font-black text-slate-900 uppercase tracking-[0.15em]">Share:</span>
                <div className="flex items-center gap-3">
                   <button 
                     onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`, '_blank')}
                     className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-blue-200"
                   >
                     <Facebook size={16} fill="white"/>
                   </button>
                   <button 
                     onClick={() => window.open(`https://twitter.com/intent/tweet?url=${window.location.href}&text=${blog.title}`, '_blank')}
                     className="w-10 h-10 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-sky-100"
                   >
                     <Twitter size={16} fill="white"/>
                   </button>
                   <button 
                     onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`, '_blank')}
                     className="w-10 h-10 rounded-full bg-[#0077B5] text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-blue-100"
                   >
                     <Linkedin size={16} fill="white"/>
                   </button>
                </div>
             </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetail;

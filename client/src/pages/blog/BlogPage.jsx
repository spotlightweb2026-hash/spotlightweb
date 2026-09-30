import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Search, ChevronRight } from 'lucide-react';
import { fetchAllBlogs } from '../../services/api';
import BlogCard from '../../components/blog/BlogCard';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import '../../components/blog/blog.css';

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef(null);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const res = await fetchAllBlogs();
        setBlogs(res.data.data);
        setFilteredBlogs(res.data.data);
      } catch (err) {
        console.error("Error loading blogs:", err);
      } finally {
        setLoading(false);
      }
    };
    loadBlogs();
  }, []);

  useEffect(() => {
    if (!loading && filteredBlogs.length > 0) {
      gsap.fromTo('.gsap-blog-card', 
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power4.out" }
      );
    }
  }, [loading, filteredBlogs]);

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
  };

  useEffect(() => {
    const filtered = blogs.filter(blog => 
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBlogs(filtered);
  }, [searchTerm, blogs]);

  const categories = React.useMemo(() => [...new Set(blogs.map(blog => blog.category))], [blogs]);

  return (
    <div className="blog-page-new public-page">
      <Navbar />
      
      <main className="blog-container-new pt-24 pb-20">
        <div className="container mx-auto px-6">
          
          <header className="mb-12 text-center max-w-4xl mx-auto mt-5">
             <div className="inline-block px-8 py-1.5 bg-[#1A46B8]/5 text-[#1A46B8] rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                Broadcast Intelligence Hub
             </div>
             <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-[1.1] tracking-tight">
                The <span className="text-[#1A46B8]">Spotlight</span> Journal.
             </h1>
             <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-xl mx-auto">
                Deciphering brand architecture, creative physics, and the mechanics of digital dominance.
             </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-10">
            
            {/* Main Content Area */}
            <div className="lg:col-span-8 space-y-10">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-40 space-y-4">
                  <div className="w-16 h-16 border-4 border-[#1A46B8] border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-xs font-black text-[#1A46B8] uppercase tracking-widest animate-pulse">Syncing Transmissions...</span>
                </div>
              ) : (
                <>
                  {filteredBlogs.map(blog => (
                    <BlogCard key={blog._id} blog={blog} />
                  ))}
                  
                  {filteredBlogs.length === 0 && (
                    <div className="py-32 text-center bg-slate-50/50 rounded-[40px] border-2 border-dashed border-slate-100">
                       <div className="w-20 h-20 bg-white rounded-3xl shadow-xl shadow-slate-200/50 flex items-center justify-center mx-auto mb-6 text-slate-300">
                          <Search size={32} />
                       </div>
                       <h3 className="text-2xl font-black text-slate-900">No matching intelligence.</h3>
                       <p className="text-slate-500 font-medium mt-2">Adjust your frequency or try a different keyword.</p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-10">
              {/* Search Widget */}
              <div className="sidebar-widget">
                <div className="widget-header">
                  <span className="accent-bar"></span>
                  <h3 className="widget-title">Search</h3>
                </div>
                <div className="search-box-wrap mt-8">
                  <input 
                    type="text" 
                    placeholder="Type keywords..."
                    value={searchTerm}
                    onChange={handleSearch}
                    className="search-input"
                  />
                  <button className="search-btn">
                    <Search size={20} />
                  </button>
                </div>
              </div>

              {/* Categories Widget */}
              <div className="sidebar-widget">
                <div className="widget-header">
                  <span className="accent-bar"></span>
                  <h3 className="widget-title">Sectors</h3>
                </div>
                <div className="categories-list mt-8 space-y-2">
                  <button 
                    onClick={() => setFilteredBlogs(blogs)}
                    className="category-item group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-[#1A46B8] transition-colors" />
                      <span className="cat-name">All Intelligence</span>
                    </div>
                    <span className="cat-count">{blogs.length.toString().padStart(2, '0')}</span>
                  </button>
                  {categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => {
                        const filtered = blogs.filter(b => b.category === cat);
                        setFilteredBlogs(filtered);
                      }}
                      className="category-item group"
                    >
                      <div className="flex items-center gap-3">
                        <ChevronRight size={14} className="text-slate-300 group-hover:text-[#1A46B8] transition-all" />
                        <span className="cat-name">{cat}</span>
                      </div>
                      <span className="cat-count">
                        {blogs.filter(b => b.category === cat).length.toString().padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter / CTA Widget */}
              <div className="sidebar-widget bg-[#1A46B8] border-none text-white overflow-hidden relative group">
                 <div className="relative z-10">
                   <h4 className="text-xl font-black mb-4">Direct Insight.</h4>
                   <p className="text-white/70 text-sm font-medium mb-6 leading-relaxed">Join 12,000+ brand leaders receiving our weekly strategic analysis.</p>
                   <button className="w-full py-4 bg-white text-[#1A46B8] font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl hover:bg-[#FFC300] hover:text-black transition-all">
                      Deploy Protocol
                   </button>
                 </div>
                 <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all"></div>
              </div>
            </aside>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPage;

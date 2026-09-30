import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ChevronRight, ArrowRight } from 'lucide-react';

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();
  
  const date = new Date(blog.publishedAt);
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();

  return (
    <div 
      className="blog-card-new gsap-blog-card group"
      onClick={() => navigate(`/blog/${blog.slug}`)}
    >
      {/* Left Image Section */}
      <div className="blog-card-img-container">
        <img 
          src={blog.coverImage || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'} 
          alt={blog.title} 
        />
        <div className="blog-card-date-badge">
          <span className="day">{day}</span>
          <span className="month">{month}</span>
        </div>
        <div className="blog-card-img-overlay"></div>
      </div>
      
      {/* Right Content Section */}
      <div className="blog-card-body">
        <div className="blog-card-meta-row">
          <span className="blog-card-category-tag">{blog.category}</span>
          <div className="blog-card-time">
            <Clock size={14} />
            <span>{blog.readTime} MIN READ</span>
          </div>
        </div>
        
        <h3 className="blog-card-new-title">{blog.title}</h3>
        <p className="blog-card-new-excerpt">{blog.excerpt}</p>
        
        <div className="blog-card-footer-new">
          <div className="blog-card-author-info">
            <div className="author-avatar-wrap">
              {blog.author?.avatar ? (
                <img src={blog.author.avatar} alt={blog.author.name} />
              ) : (
                <div className="author-placeholder">{blog.author?.name?.charAt(0)}</div>
              )}
            </div>
            <span className="author-name-text">{blog.author?.name}</span>
          </div>
          
          <button className="blog-card-read-more">
            Read More <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;

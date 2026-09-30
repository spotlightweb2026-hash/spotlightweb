import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String, required: true },
  contentHtml: { type: String, required: true },
  category: { type: String, default: 'Strategy' },
  coverImage: { type: String },
  readTime: { type: Number, default: 5 },
  author: {
    name: { type: String, default: 'Spotlight AI' },
    role: { type: String, default: 'Intelligence Engine' },
    avatar: { type: String }
  },
  isActive: { type: Boolean, default: true },
  tags: [{ type: String }],
  publishedAt: { type: Date, default: Date.now }
}, { timestamps: true });

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;

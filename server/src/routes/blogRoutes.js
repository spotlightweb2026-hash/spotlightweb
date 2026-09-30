import express from 'express';
import { 
  getBlogs, 
  getBlogBySlug, 
  adminGetBlogs, 
  createBlog, 
  updateBlog, 
  deleteBlog 
} from '../controllers/blogController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// Public Routes
router.get('/', getBlogs);
router.get('/:slug', getBlogBySlug);

// Admin Routes (Protected)
router.get('/admin/all', protect, adminGetBlogs);
router.post('/admin', protect, createBlog);
router.put('/admin/:id', protect, updateBlog);
router.delete('/admin/:id', protect, deleteBlog);

export default router;

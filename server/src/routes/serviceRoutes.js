import express from 'express';
import { protect } from '../middlewares/auth.js';
import { upload } from '../config/cloudinary.js';
import {
  getAllServices, getServiceBySlug, getServiceById, createService, updateService,
  deleteService, adminGetAllServices, uploadImage, seedServices,
} from '../controllers/serviceController.js';

const router = express.Router();

// Public
router.get('/', getAllServices);
router.get('/:slug', getServiceBySlug);

// Admin
router.get('/admin/all', protect, adminGetAllServices);
router.get('/admin/:id', protect, getServiceById);
router.post('/admin', protect, createService);
router.post('/admin/seed', protect, seedServices);
router.put('/admin/:id', protect, updateService);
router.delete('/admin/:id', protect, deleteService);
router.post('/admin/upload', protect, upload.single('image'), uploadImage);

export default router;

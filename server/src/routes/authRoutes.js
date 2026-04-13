import express from 'express';
import { loginAdmin, getMe, seedAdmin } from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.post('/login', loginAdmin);
router.get('/me', protect, getMe);
router.post('/seed', seedAdmin);

export default router;

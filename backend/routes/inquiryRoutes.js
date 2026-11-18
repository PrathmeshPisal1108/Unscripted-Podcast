import express from 'express';
import { createInquiry, getInquiries, getHealth } from '../controllers/inquiryController.js';

const router = express.Router();

// Routes
router.post('/inquiries', createInquiry);
router.get('/inquiries', getInquiries);
router.get('/health', getHealth);

export default router;

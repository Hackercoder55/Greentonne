import express from 'express';
const router = express.Router();
import { 
    addOrderItems, 
    getMyOrders, 
    getOrderCertificate,
    getOrderReceipt // NEW: Import getOrderReceipt
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').post(protect, addOrderItems);
router.route('/myorders').get(protect, getMyOrders);
router.route('/:id/certificate').get(protect, getOrderCertificate);
router.route('/:id/receipt').get(protect, getOrderReceipt); // NEW: Add the receipt route

export default router;
import express from 'express';
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
  cancelOrder
} from '../controllers/orderController.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', verifyToken, createOrder);
router.get('/user', verifyToken, getUserOrders);
router.get('/:id', verifyToken, getOrderById);
router.put('/:id', verifyToken, verifyAdmin, updateOrderStatus);
router.delete('/:id', verifyToken, cancelOrder);

// Admin routes
router.get('/', verifyToken, verifyAdmin, getAllOrders);

export default router;

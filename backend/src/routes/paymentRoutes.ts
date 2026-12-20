import { Router } from 'express';
import { createPayment, getPayments } from '../controllers/paymentController';

const paymentRoutes = Router();

paymentRoutes.get('/', getPayments);
paymentRoutes.post('/', createPayment);

export default paymentRoutes;

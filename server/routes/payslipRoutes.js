import {Router} from 'express';
import {protect,protectAdmin} from '../middleware/auth.js';
import {createPaySlip,getPaySlip,getPaySlipById} from '../controller/payslipController.js';


const payslipRouter=Router();


payslipRouter.post('/', protect,protectAdmin, createPaySlip);
payslipRouter.get('/', protect, getPaySlip);
payslipRouter.get('/:id', protect, getPaySlipById);

export default payslipRouter;

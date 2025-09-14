import express from 'express';
import {getAllOrdersForAdmin,getOrderDetailsForAdmin,updateOrderStatus,deleteOrderByAdmin,clearAllOrders} from '../../controllers/admin/order-controller.js';

const router = express.Router();


router.get('/get',getAllOrdersForAdmin);
router.get('/details/:id',getOrderDetailsForAdmin);
router.put('/update/:id',updateOrderStatus);
router.delete('/:id',deleteOrderByAdmin);
router.delete('/',clearAllOrders);


export default router;


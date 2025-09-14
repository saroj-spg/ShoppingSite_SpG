import express from 'express';

const router = express.Router();
import { addAddress, fetchAllAddress, editAddress, deleteAddress } from '../../controllers/shop/address-controller.js';  

router.post('/add', addAddress);    
router.get('/get/:userId', fetchAllAddress);    
router.put('/edit/:addressId', editAddress);    
router.delete('/delete/:addressId', deleteAddress);


export default router;
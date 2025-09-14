import express from 'express';
const router = express.Router();

import { getFilteredProducts, getProductDetails } from '../../controllers/shop/products-controller.js';


router.get('/get', getFilteredProducts);
router.get('/get/:id',getProductDetails)

export default router;

import express from 'express';
import {
  handleImageUpload,
  addProduct,
  editProduct,
  deleteProduct,
  fetchAllProducts,
} from '../../controllers/admin/products-controller.js';

import { upload } from '../../helpers/cloudinary.js';


const router = express.Router();


router.post('/upload-image', upload.single('my_file'), handleImageUpload);

router.post('/add', upload.single('image'), addProduct);
router.put('/edit/:id', upload.single('image'), editProduct);
router.delete('/delete/:id', deleteProduct);
router.get('/get', fetchAllProducts);


export default router;
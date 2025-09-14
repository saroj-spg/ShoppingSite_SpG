import express from 'express';
import { submitContactMessage, getAllContactMessages, deleteContactMessage } from '../../controllers/admin/contact-controller.js';

const router = express.Router();

router.post('/submit', submitContactMessage);
router.get('/get-all', getAllContactMessages);
router.delete('/delete/:messageId', deleteContactMessage);

export default router;

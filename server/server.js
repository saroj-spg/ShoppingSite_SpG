import mongoose from 'mongoose';
mongoose.set('strictQuery', false);
import cookieParser from 'cookie-parser';
import cors from 'cors';
import authRouter from './routes/auth/auth-routes.js';
import adminProductsRouter from './routes/admin/products-routes.js';
import shopProductsRouter from './routes/shop/products-routes.js';
import shopCartRouter from './routes/shop/cart-routes.js';
import shopAddressRouter from './routes/shop/address-routes.js';
import shopOrderRouter from './routes/shop/order-routes.js';
import adminOrderRouter from './routes/admin/order-routes.js';
import shopSearchRouter from './routes/shop/search-routes.js';
import commonFeatureRouter from './routes/common/feature-routes.js';
import adminUserRoutes from './routes/admin/user-routes.js';
import adminContactRouter from './routes/admin/contact-routes.js';
import shopReviewRouter from './routes/shop/review-routes.js';
import esewaRoutes from './routes/esewa/esewa-routes.js';
import express from 'express';
import dotenv from 'dotenv';
import session from 'express-session';

dotenv.config();
const app = express();


const MONGO_URI = 'mongodb+srv://Saurav:SpG1@cluster0.y2yvmuh.mongodb.net/ecom?retryWrites=true&w=majority&appName=Cluster0';


mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cache-Control', 'Expires', 'Pragma'],
    credentials: true
}));

app.use(cookieParser()); 
app.use(express.json()); 
app.use('/uploads', express.static('uploads')); 

app.use('/api/auth',authRouter);
app.use(
  session({
    secret: process.env.SESSION_SECRET,  
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },           
  })
);
app.use('/api/shop/products',shopProductsRouter);
app.use('/api/shop/cart',shopCartRouter);
app.use('/api/admin/orders', adminOrderRouter);
app.use('/api/shop/address', shopAddressRouter);
app.use('/api/shop/search', shopSearchRouter);
app.use('/api/common/feature', commonFeatureRouter);
app.use('/api/admin/products',adminProductsRouter);
app.use('/api/shop/orders',shopOrderRouter);
app.use('/api/admin/users',adminUserRoutes);
app.use('/api/admin/contacts',adminContactRouter);
app.use('/api/shop/reviews', shopReviewRouter);

app.use('/api/payment', esewaRoutes);






app.get('/', (req, res) => {
    res.send('Hello World');
});




const port = 5000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});




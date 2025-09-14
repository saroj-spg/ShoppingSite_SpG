import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';  // <-- Fix import here

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

const imageUploadUtil = async (file) => {
  try {
    const base64 = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
    const result = await cloudinary.uploader.upload(base64, {
      folder: 'products',
      resource_type: 'auto',
    });
    return result;
  } catch (error) {
    console.error('Cloudinary Upload Error:', error);
    throw new Error('Failed to upload image');
  }
};

export { upload, imageUploadUtil };

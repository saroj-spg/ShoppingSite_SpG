import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductImageUpload from '@/components/admin-view/image-upload';
import { Button } from '@/components/ui/button';
import {
  addFeatureImage,
  getFeatureImages,
  deleteFeatureImage,
} from '@/store/common-slice';

const AdminDashboard = () => {
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const [lastUploadedUrl, setLastUploadedUrl] = useState(''); 
  const dispatch = useDispatch();
  const featureImages = useSelector((state) => state.commonFeature.featureImages);

  useEffect(() => {
    dispatch(getFeatureImages());
  }, [dispatch]);

  const handleUploadFeatureImage = async () => {
    if (!uploadedImageUrl) {
      alert('Please upload an image first.');
      return;
    }
    if (uploadedImageUrl === lastUploadedUrl) {
      alert('This image was already uploaded. Please choose a different image.');
      return;
    }
    setImageLoadingState(true);
    try {
      await dispatch(addFeatureImage(uploadedImageUrl));
      dispatch(getFeatureImages());
      setLastUploadedUrl(uploadedImageUrl);
      setUploadedImageUrl('');
      setImageFile(null);
    } catch (error) {
      console.error('Add feature image error:', error);
    } finally {
      setImageLoadingState(false);
    }
  };

  const handleDeleteImage = async (id) => {
    if (window.confirm('Are you sure you want to delete this image?')) {
      try {
        await dispatch(deleteFeatureImage(id));
        dispatch(getFeatureImages());
      } catch (error) {
        console.error('Delete feature image error:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-10 mt-0">
      <div className="max-w-5xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
          Upload Feature Image
        </h2>

        <ProductImageUpload
          imageFile={imageFile}
          setImageFile={setImageFile}
          uploadedImageUrl={uploadedImageUrl}
          setUploadedImageUrl={setUploadedImageUrl}
          setImageLoadingState={setImageLoadingState}
          imageLoadingState={imageLoadingState}
        />

        <div className="mt-6 flex justify-center">
          <Button
            onClick={handleUploadFeatureImage}
            disabled={
              imageLoadingState ||
              !uploadedImageUrl ||
              uploadedImageUrl === lastUploadedUrl
            }
            className={`w-36 text-lg font-semibold transition-colors duration-300 rounded-md shadow-md ${
              imageLoadingState
                ? 'bg-blue-300 cursor-not-allowed text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            } flex items-center justify-center gap-2`}
          >
            {imageLoadingState && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            )}
            {imageLoadingState ? 'Uploading...' : 'Upload'}
          </Button>
        </div>

        {featureImages && featureImages.length > 0 && (
          <section className="mt-12">
            <h3 className="text-2xl font-semibold mb-6 text-gray-700 border-b pb-1">
              Feature Images
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {featureImages.map((img) => (
                <div
                  key={img._id}
                  className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
                >
                  <img
                    src={img.image}
                    alt="Feature"
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-3 flex justify-center bg-gray-100">
                    <Button
                      size="sm"
                      className="bg-red-600 text-white hover:bg-red-700 shadow-sm transition"
                      onClick={() => handleDeleteImage(img._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

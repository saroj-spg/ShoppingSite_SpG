import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/button';
import { UploadCloud, XCircle, Loader2 } from 'lucide-react';

const ProductImageUpload = ({
  imageFile,
  setImageFile,
  uploadedImageUrl,
  setUploadedImageUrl,
  imageLoadingState,
  setImageLoadingState,
  isEditMode,
}) => {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localPreviewUrl, setLocalPreviewUrl] = useState(null);

  const handleImageFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      const previewURL = URL.createObjectURL(selectedFile);
      setLocalPreviewUrl(previewURL);
      setImageFile(selectedFile);
    } else {
      console.error('Invalid file type. Please select an image.');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      const previewURL = URL.createObjectURL(droppedFile);
      setLocalPreviewUrl(previewURL);
      setImageFile(droppedFile);
    } else {
      console.error('Invalid file type. Please drop an image.');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    if (!imageLoadingState && !isEditMode) {
      inputRef.current?.click();
    }
  };

  const handleCancel = () => {
    setImageFile(null);
    setUploadedImageUrl("");
    setLocalPreviewUrl(null);
  };

  const uploadImageToCloudinary = async () => {
    try {
      setImageLoadingState(true);
      const data = new FormData();
      data.append('my_file', imageFile);

      const response = await fetch('http://localhost:5000/api/admin/products/upload-image', {
        method: 'POST',
        body: data,
      });

      const result = await response.json();
      if (result.success && (result.imageUrl || result.image_url || result.url || (result.result && result.result.url))) {
        const url = result.imageUrl || result.image_url || result.url || (result.result && result.result.url);
        setUploadedImageUrl(url);
        console.log("Uploaded Image URL:", url); // <-- Add this line
      }
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setImageLoadingState(false);
    }
  };

  useEffect(() => {
    if (imageFile !== null) {
      uploadImageToCloudinary();
    }
    // eslint-disable-next-line
  }, [imageFile]);

  useEffect(() => {
    return () => {
      if (localPreviewUrl) {
        URL.revokeObjectURL(localPreviewUrl);
      }
    };
  }, [localPreviewUrl]);

  const previewImageSrc = uploadedImageUrl || localPreviewUrl;

  return (
    <div className="w-full max-w-md mx-auto">
      <label className="block text-sm font-medium mb-2 text-gray-700">Upload Image</label>

      <div
        className={`relative flex flex-col items-center justify-center w-full border-2 border-dashed rounded-xl p-6 transition 
          ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-100'} 
          ${imageLoadingState || isEditMode ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          ref={inputRef}
          onChange={handleImageFileChange}
          className="hidden"
          disabled={imageLoadingState || isEditMode}
        />

        {previewImageSrc ? (
          <div className="relative">
            <img
              src={previewImageSrc}
              alt="Image Preview"
              className="object-cover w-48 h-48 rounded-lg border mb-2"
            />
            {!imageLoadingState && (
              <XCircle
                onClick={handleCancel}
                className="absolute top-2 right-2 w-6 h-6 text-red-500 cursor-pointer"
              />
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center text-gray-400">
            {imageLoadingState ? (
              <>
                <Loader2 className="animate-spin h-6 w-6 mb-2" />
                <p className="text-sm">Uploading...</p>
              </>
            ) : (
              <>
                <p className="text-sm text-center">Drag & drop or click to select an image</p>
                <UploadCloud className="mt-2 h-8 w-8" />
              </>
            )}
          </div>
        )}

        <Button
          type="button"
          onClick={handleClick}
          className="mt-4"
          disabled={imageLoadingState || isEditMode}
        >
          {imageLoadingState ? (
            <>
              <Loader2 className="animate-spin mr-2 h-4 w-4" />
              Uploading...
            </>
          ) : (
            <>
              <UploadCloud className="mr-2 h-4 w-4" />
              Choose Image
            </>
          )}
        </Button>
      </div>

      {imageFile && !imageLoadingState && (
        <div className="mt-4 text-sm text-gray-700">
          <p><strong>File Name:</strong> {imageFile.name}</p>
        </div>
      )}
    </div>
  );
};

export default ProductImageUpload;
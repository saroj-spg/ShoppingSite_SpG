import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import React from 'react';

const AdminProductTile = ({
  product,
  setFormData,
  setOpenCreateProductsDialog,
  setCurrentEditedId,
  handleDeleteProduct,
}) => {
  const hasSale = product?.salePrice > 0;
  const isValidImage = product?.image && product.image.trim() !== "";


  const fullImageUrl = isValidImage
    ? (product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`)
    : null;

  return (
    <Card className="w-full max-w-[340px] h-[570px] mx-auto rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300 bg-white border border-gray-200">
    
      <div className="relative h-[240px] bg-gray-100">
        {isValidImage ? (
          <img
            src={fullImageUrl}
            alt={product?.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No Image Available
          </div>
        )}
        {hasSale && (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            SALE
          </span>
        )}
      </div>

      <CardContent className="p-4 space-y-2 text-gray-700">
        <h2 className="text-lg font-semibold text-center text-gray-800 truncate">
          {product?.title}
        </h2>
        <p className="text-sm text-gray-600 text-center">
          {product?.totalStock > 0 ? `${product?.totalStock} in stock` : "Out of Stock"}
        </p>

        <div className="flex items-center justify-between text-sm">
          <span className={`${hasSale ? 'line-through text-gray-400' : 'text-green-600 font-medium'}`}>
            Rs{product?.price}
          </span>
          {hasSale && (
            <span className="text-green-600 font-semibold text-base">
              Rs.{product?.salePrice}
            </span>
          )}

        </div>
      </CardContent>


      <CardFooter className="flex gap-3 px-4 pb-4 mt-auto">
        <Button
          onClick={() => {
            setFormData(product);
            setOpenCreateProductsDialog(true);
            setCurrentEditedId(product._id);
          }}
          className="w-1/2 bg-blue-500 hover:bg-blue-600 text-white font-semibold transition duration-200"
        >
          Edit
        </Button>
        <Button
          onClick={() => handleDeleteProduct(product._id)}
          className="w-1/2 bg-red-500 hover:bg-red-600 text-white font-semibold transition duration-200"
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AdminProductTile;
import { Card, CardContent } from '@/components/ui/card';
import React from 'react';

const ShoppingProductTile = ({ product, handleGetProductDetails }) => {
  const hasSale = product?.salePrice > 0 && product?.salePrice < product?.price;
  const isValidImage = product?.image && product.image.trim() !== '';
  const fullImageUrl = isValidImage
    ? product.image.startsWith('http')
      ? product.image
      : `http://localhost:5000${product.image}`
    : null;

  return (
    <Card
      className="w-full max-w-[320px] h-[430px] mx-auto rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer bg-white border border-gray-200 hover:bg-gray-50"
      onClick={() => handleGetProductDetails(product?._id)}
    >
      <div className="relative h-[230px] bg-gray-100 overflow-hidden rounded-t-2xl transition-transform duration-300 hover:scale-105">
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

        {product?.totalStock === 0 ? (
          <span className="absolute top-2 right-2 bg-red-600 text-white text-[10px] px-2 py-[2px] rounded-full shadow">
            OUT OF STOCK
          </span>
        ) : product?.totalStock < 10 ? (
          <span className="absolute top-2 right-2 bg-green-600 text-white text-[10px] px-2 py-[2px] rounded-full shadow">
            Only {product?.totalStock} left
          </span>
        ) : null}

        {hasSale && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] px-2 py-[2px] rounded-full shadow">
            SALE
          </span>
        )}
      </div>

      <CardContent className="px-4 pt-3 pb-4 text-gray-700 space-y-1">
        <h2 className="text-base font-semibold text-center text-gray-800 truncate">
          {product?.title}
        </h2>

        <div className="text-center text-xs text-gray-500">
          <span>{product?.brand}</span> | <span>{product?.category}</span>
        </div>

        <div className="flex items-center justify-center space-x-2 pt-1">
          <span className={`${hasSale ? 'line-through text-gray-400 text-sm' : 'text-green-600 font-medium text-base'}`}>
            Rs.{product?.price}
          </span>
          {hasSale && (
            <span className="text-green-600 font-semibold text-base">
              Rs.{product?.salePrice}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ShoppingProductTile;

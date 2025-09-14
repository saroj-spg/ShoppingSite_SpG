import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2 } from 'lucide-react';
import {
  deleteCartItem,
  fetchCartItems,
  updateCartItemQty,
} from '@/store/shop/cart-slice';


const BASE_URL = 'http://localhost:5000';

const UserCartItemsContent = ({ cartItem }) => {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.auth?.user?.id);

  const product = typeof cartItem?.productId === 'object'
    ? cartItem.productId
    : null;

  const productId = product ? product._id : cartItem.productId;

  const title = product?.title || 'Unnamed Product';
  const image = product?.image || '';
  const price = Number(product?.price) || 0;
  const salePrice = Number(product?.salePrice) || 0;
  const quantity = Number(cartItem?.quantity) || 1;
  const hasSale = salePrice > 0 && salePrice < price;

  const imageUrl = image.startsWith('http')
    ? image
    : `${BASE_URL}${image}`;

  const handleQtyChange = async (change) => {
    const newQty = quantity + change;
    if (newQty < 1) return;
    try {
      const res = await dispatch(updateCartItemQty({ userId, productId, quantity: newQty }));
      if (res?.payload?.success) {
        dispatch(fetchCartItems(userId));
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const handleRemove = async () => {
    try {
      const res = await dispatch(deleteCartItem({ userId, productId }));
      if (res?.payload?.success) {
        dispatch(fetchCartItems(userId));
      }
    } catch (error) {
      console.error("Error deleting cart item:", error);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
      {/* Product Image and Info */}
      <div className="flex items-start gap-4 w-full sm:w-auto">
        <img
          src={imageUrl}
          alt={title}
          className="w-24 h-24 rounded-xl object-cover shadow-sm"
        />
        <div className="flex flex-col justify-between">
          <h3 className="text-base font-semibold text-gray-800 leading-tight">{title}</h3>

          <div className="flex items-center gap-3 mt-4">
            <Button
              size="icon"
              onClick={() => handleQtyChange(-1)}
              disabled={quantity <= 1}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700"
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="text-base font-medium text-gray-800">{quantity}</span>
            <Button
              size="icon"
              onClick={() => handleQtyChange(1)}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-end sm:items-center min-w-[130px] mt-4 sm:mt-0">
        {hasSale ? (
          <>
            <p className="text-sm text-gray-400 line-through">
              Rs{(price * quantity).toFixed(2)}
            </p>
            <p className="text-lg font-bold text-green-600">
              Rs{(salePrice * quantity).toFixed(2)}
            </p>
          </>
        ) : (
          <p className="text-lg font-bold text-green-600">
            Rs{(price * quantity).toFixed(2)}
          </p>
        )}
        <Button
          size="icon"
          variant="ghost"
          className="text-red-500 mt-3 hover:bg-red-100"
          onClick={handleRemove}
        >
          <Trash2 className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default UserCartItemsContent;

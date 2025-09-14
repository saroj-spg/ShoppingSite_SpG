import React, { useEffect } from 'react';
import { SheetContent, SheetHeader, SheetTitle } from '../ui/sheet';
import UserCartItemsContent from './cart-items-content';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCartItems } from '@/store/shop/cart-slice';
import { ShoppingCart } from 'lucide-react';

const UserCartWrapper = ({ setOpenCartSheet, cartItems }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const userId = user?.id || user?._id || '';

  useEffect(() => {
    if (userId) {
      dispatch(fetchCartItems(userId));
    }
  }, [dispatch, userId]);

  const validCartItems = cartItems.filter(
    (item) => item?.productId && typeof item.productId === 'object'
  );

  const totalAmount = validCartItems.reduce((sum, item) => {
    const product = item.productId;
    const price = Number(product.price) || 0;
    const salePrice = Number(product.salePrice) || 0;
    const quantity = Number(item.quantity) || 1;
    return sum + (salePrice > 0 && salePrice < price ? salePrice : price) * quantity;
  }, 0);

  const totalQuantity = validCartItems.reduce(
    (sum, item) => sum + (Number(item.quantity) || 1),
    0
  );

  const uniqueItemsCount = validCartItems.length;

  return (
    <SheetContent className="w-full sm:max-w-md bg-white shadow-xl px-6 py-5 flex flex-col justify-between">
      <SheetHeader>
        <SheetTitle className="text-2xl font-bold text-gray-900">Your Cart</SheetTitle>
      </SheetHeader>

      <div className="mt-4 flex-1 overflow-y-auto space-y-4 max-h-[65vh] pr-1">
        {validCartItems.length > 0 ? (
          validCartItems.map((item) => (
            <UserCartItemsContent
              key={
                item._id ||
                (typeof item.productId === 'object' ? item.productId._id : item.productId)
              }
              cartItem={item}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-500 mt-10">
            <ShoppingCart className="w-10 h-10 mb-2" />
            <p>Your cart is empty</p>
          </div>
        )}
      </div>

      {validCartItems.length > 0 && (
        <div className="border-t pt-4 mt-6">
          <div className="bg-gray-50 p-4 rounded-lg shadow-sm space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Unique Items</span>
              <span className="font-medium text-gray-800">{uniqueItemsCount}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Total Quantity</span>
              <span className="font-medium text-gray-800">{totalQuantity}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-gray-800 border-t pt-2">
              <span>Total Amount</span>
              <span className="text-green-600">Rs.{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <Button
            onClick={() => {
              navigate('/shop/checkout');
              setOpenCartSheet(false);
            }}
            className="w-full mt-4 bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Proceed to Checkout
          </Button>
        </div>
      )}
    </SheetContent>
  );
};

export default UserCartWrapper;

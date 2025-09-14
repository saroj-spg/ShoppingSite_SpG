import React, { useState, useEffect } from 'react';
import img from '../../assets/account.png';
import Address from '@/components/shopping-view/address';
import UserCartItemsContent from '@/components/shopping-view/cart-items-content';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCartItems, clearCart } from '@/store/shop/cart-slice';
import { Button } from '@/components/ui/button';
import { createNewOrder } from '@/store/shop/order-slice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { clearCartOnServer } from '@/store/shop/cart-slice';
import { Loader2 } from 'lucide-react';

const PAYMENT_METHODS = {
  ESEWA: 'esewa',
  KHALTI: 'khalti',
  COD: 'cod',
};

const ShoppingCheckout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems = [] } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);

  const [address, setAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS.COD);
  const [loading, setLoading] = useState(false);

  // Calculate totals
  const totalAmount = cartItems.reduce((sum, itm) => {
    const price =
      itm.productId?.salePrice > 0
        ? itm.productId.salePrice
        : itm.productId?.price ?? 0;
    return sum + price * (itm.quantity ?? 1);
  }, 0);

  const totalQuantity = cartItems.reduce(
    (sum, itm) => sum + (itm.quantity ?? 1),
    0
  );
  const itemsCount = cartItems.length;

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchCartItems(user.id));
    }
  }, [user?.id, dispatch]);

  const getButtonTitle = () => {
    switch (paymentMethod) {
      case PAYMENT_METHODS.ESEWA:
        return 'Pay with eSewa';
      case PAYMENT_METHODS.KHALTI:
        return 'Pay with Khalti';
      case PAYMENT_METHODS.COD:
        return 'Place Order (COD)';
      default:
        return 'Proceed';
    }
  };

  const handlePayment = async () => {
    if (!address) {
      toast.error('Please select a delivery address');
      return;
    }
    if (!user?.id) {
      toast.error('You must be logged in');
      return;
    }
    if (itemsCount === 0) {
      toast.error('Your cart is empty');
      return;
    }

    const orderPayload = {
      userId: user.id,
      cartItems: cartItems.map((it) => ({
        productId: it.productId._id,
        title: it.productId.title,
        image: it.productId.image,
        price: it.productId.salePrice > 0 ? it.productId.salePrice : it.productId.price,
        quantity: it.quantity,
      })),
      addressInfo: {
        address: address.address,
        city: address.city,
        state: address.state,
        country: address.country,
        zipCode: address.zipCode,
        phoneNumber: address.phoneNumber,
        email: address.email,
        notes: address.notes,
      },
      paymentMethod,
      totalAmount,
      totalQuantity,
    };

    try {
      setLoading(true);
      const res = await dispatch(createNewOrder(orderPayload));
      setLoading(false);

      const payload = res.payload;
      if (!payload?.success) {
        toast.error(res.error?.message || 'Failed to create order');
        return;
      }

    
    
if (paymentMethod === PAYMENT_METHODS.ESEWA && payload.formHTML) {

  document.open();
  document.write(payload.formHTML);
  document.close();
  return; 
}

// For Khalti redirect
if (
  (paymentMethod === PAYMENT_METHODS.KHALTI) &&
  payload.paymentUrl
) {
  dispatch(clearCart());
  if (user?.id) dispatch(clearCartOnServer(user.id));
  window.location.href = payload.paymentUrl;
  return;
}

      
      if (paymentMethod === PAYMENT_METHODS.COD && payload.orderId) {
        dispatch(clearCart());
        if (user?.id) dispatch(clearCartOnServer(user.id));
        navigate(`/shop/payment-success?orderId=${payload.orderId}&method=${paymentMethod}`);
      }
    } catch (err) {
      setLoading(false);
      toast.error('Something went wrong creating the order.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <div className="relative h-64 bg-white shadow rounded overflow-hidden">
        <img src={img} alt="Checkout" className="w-full h-full object-cover" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">

        <Address setCurrentSelectedAddress={setAddress} />

        <div className="bg-white p-5 rounded shadow flex flex-col gap-4">
          {itemsCount ? (
            cartItems.map((it) => (
              <UserCartItemsContent
                key={it._id || it.productId._id}
                cartItem={it}
              />
            ))
          ) : (
            <div className="py-10 text-center text-gray-600">
              Your cart is empty.
            </div>
          )}

          {itemsCount > 0 && (
            <>
              <div className="flex justify-between text-gray-700 font-medium mt-4">
                <span>Total Items: {itemsCount}</span>
                <span>Total Quantity: {totalQuantity}</span>
                <span>Total Amount: Rs.{totalAmount.toFixed(2)}</span>
              </div>

              <div>
                <label htmlFor="payment-method" className="font-semibold">
                  Payment Method:
                </label>
                <select
                  id="payment-method"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="border p-2 rounded w-full mt-1"
                >
                  <option value={PAYMENT_METHODS.COD}>Cash on Delivery</option>
                  <option value={PAYMENT_METHODS.ESEWA}>eSewa</option>
                  <option value={PAYMENT_METHODS.KHALTI}>Khalti</option>
                </select>
              </div>

              <Button
                onClick={handlePayment}
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded mt-4"
              >
                {getButtonTitle()}
              </Button>
              {loading && <Loader2 className="animate-spin" />}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoppingCheckout;

import { DialogContent } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import React, { useEffect, useState } from 'react';
import CommonForm from '../common/form';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import {
  getAllOrdersForAdmin,
  updateOrderStatus,
} from '@/store/admin/order-slice';

const AdminOrderDetailsView = ({ orderDetails, onClose }) => {
  const [formData, setFormData] = useState({ status: '' });
  const dispatch = useDispatch();

  useEffect(() => {
    if (orderDetails?.orderStatus) {
      setFormData({ status: orderDetails.orderStatus });
    }
  }, [orderDetails]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, status: e.target.value });
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    const { status } = formData;

    const data = await dispatch(updateOrderStatus({ id: orderDetails._id, status }));

    if (data?.payload) {
      toast.success("Order status updated successfully!", {
        position: 'top-right',
        autoClose: 2000,
      });
      dispatch(getAllOrdersForAdmin());
      // Close the dialog after update
      if (onClose) onClose();
    }
  };

  if (!orderDetails) {
    return (
      <DialogContent className="sm:max-w-[600px] p-6 rounded-2xl shadow-xl bg-white">
        <p>Loading order details...</p>
      </DialogContent>
    );
  }

  return (
    <DialogContent className="sm:max-w-[700px] p-0 rounded-2xl shadow-xl bg-white">
      <div className="max-h-[80vh] overflow-y-auto p-6 space-y-8">

        {/* Order Summary */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Order Summary</h3>
          <div className="grid gap-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span className="font-medium">Order ID:</span>
              <span>{orderDetails._id}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Order Date:</span>
              <span>{new Date(orderDetails.orderDate).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Order Status:</span>
              <span>{orderDetails.orderStatus}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Order Amount:</span>
              <span>Rs.{orderDetails.totalAmount?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Payment Method:</span>
              <span>{orderDetails.paymentMethod}</span>
            </div>
          </div>
        </section>

        <Separator />

        {/* Order Items */}
        <section className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-800">Order Items</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {orderDetails.cartItems?.map((item, index) => (
              <li key={index} className="grid grid-cols-4 gap-2 border p-2 rounded-md items-center">
                <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded" />
                <span className="col-span-2 font-medium">{item.title}</span>
                <span>Qty: {item.quantity}</span>
                <span className="text-right">${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </section>

        <Separator />

        {/* Address Info */}
        <section className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-800">Address Information</h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p><strong>Address:</strong> {orderDetails.addressInfo?.address}</p>
            <p><strong>City:</strong> {orderDetails.addressInfo?.city}</p>
            <p><strong>State:</strong> {orderDetails.addressInfo?.state}</p>
            <p><strong>Zip Code:</strong> {orderDetails.addressInfo?.zipCode}</p>
            <p><strong>Country:</strong> {orderDetails.addressInfo?.country}</p>
            <p><strong>Phone:</strong> {orderDetails.addressInfo?.phoneNumber}</p>
            <p><strong>Email:</strong> {orderDetails.addressInfo?.email}</p>
            <p><strong>Notes:</strong> {orderDetails.addressInfo?.notes}</p>
          </div>
        </section>

        <Separator />

        {/* Order Status Update */}
        <section>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Update Order Status</h3>
          <CommonForm
            formControls={[
              {
                name: 'status',
                label: 'Order Status',
                componentType: 'select',
                options: [
                  { id: 'Processing', label: 'Processing' },
                  { id: 'Confirmed', label: 'Confirmed' },
                  { id: 'Shipped', label: 'Shipped' },
                  { id: 'Delivered', label: 'Delivered' },
                  { id: 'Cancelled', label: 'Cancelled' },
                ],
                onChange: handleInputChange,
                value: formData.status,
              },
            ]}
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleUpdateStatus}
            buttonText="Update Order Status"
          />
        </section>

      </div>
    </DialogContent>
  );
};

export default AdminOrderDetailsView;
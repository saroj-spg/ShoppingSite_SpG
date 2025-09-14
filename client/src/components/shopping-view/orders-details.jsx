import React from "react";
import { DialogContent } from "../ui/dialog";
import { Separator } from "../ui/separator";
import { useSelector } from "react-redux";

const ShoppingOrdersDetailsView = () => {
  const { orderDetails } = useSelector((state) => state.shopOrder);

  if (!orderDetails || Object.keys(orderDetails).length === 0) {
    return (
      <DialogContent className="sm:max-w-[600px] p-6 rounded-2xl shadow-xl bg-white">
        <p className="text-center text-gray-600">Loading order details...</p>
      </DialogContent>
    );
  }

  const shipping =
    orderDetails.addressInfo ||
    orderDetails.shippingInfo ||
    {};

  return (
    <DialogContent className="sm:max-w-[600px] p-0 rounded-2xl shadow-xl bg-white">
      <div className="max-h-[80vh] overflow-y-auto p-6 space-y-8">
        {/* Order Summary */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Order Summary</h3>
          <div className="grid gap-2 text-sm text-gray-700">
            <div className="flex justify-between">
              <span className="font-medium">Order ID:</span>
              <span className="font-mono">{orderDetails._id}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Order Date:</span>
              <time dateTime={orderDetails.createdAt || orderDetails.orderDate}>
                {(orderDetails.createdAt || orderDetails.orderDate)
                  ? new Date(orderDetails.createdAt || orderDetails.orderDate).toLocaleDateString()
                  : "-"}
              </time>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Order Status:</span>
              <span className="capitalize">{orderDetails.orderStatus}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Payment Method:</span>
              <span>{orderDetails.paymentMethod || "N/A"}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Order Amount:</span>
              <span>Rs. {Number(orderDetails.totalAmount || 0).toFixed(2)}</span>
            </div>
          </div>
        </section>

        <Separator />

        {/* Order Items */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Cart Items</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {(orderDetails.cartItems || orderDetails.items || []).map((item, idx) => (
              <li
                key={item.productId || item._id || idx}
                className="flex items-center gap-4 border p-2 rounded-md"
              >
                <img
                  src={item.image || "/no-image.png"}
                  alt={item.productName || item.name || "Product"}
                  className="w-14 h-14 object-cover rounded"
                  style={{ background: "#f3f3f3" }}
                />
                <div className="flex-1">
                  <div className="font-medium">{item.productName || item.name}</div>
                  <div>Qty: {item.quantity || 1}</div>
                  <div>Price: Rs. {Number(item.price || 0).toFixed(2)}</div>
                  {item.salePrice && Number(item.salePrice) > 0 && (
                    <div>Sale Price: Rs. {Number(item.salePrice).toFixed(2)}</div>
                  )}
                </div>
                <div className="font-semibold">
                  Rs.{((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Separator />

        {/* Shipping Info */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Shipping Info</h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p>
              <strong>Address:</strong> {shipping.address || "-"}
            </p>
            <p>
              <strong>City:</strong> {shipping.city || "-"}
            </p>
            <p>
              <strong>State:</strong> {shipping.state || "-"}
            </p>
            <p>
              <strong>Zip Code:</strong> {shipping.zipCode || "-"}
            </p>
            <p>
              <strong>Country:</strong> {shipping.country || "-"}
            </p>
            <p>
              <strong>Phone:</strong> {shipping.phone || shipping.phoneNumber || "-"}
            </p>
            <p>
              <strong>Email:</strong> {shipping.email || "-"}
            </p>
            <p>
              <strong>Notes:</strong> {shipping.notes || "-"}
            </p>
          </div>
        </section>

        <Separator />
      </div>
    </DialogContent>
  );
};

export default ShoppingOrdersDetailsView;
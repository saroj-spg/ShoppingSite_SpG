
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "@/store/shop/cart-slice";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");
  const method = searchParams.get("method");

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [cartCleared, setCartCleared] = useState(false);

  useEffect(() => {
    if (order && !cartCleared) {
      dispatch(clearCart());
      setCartCleared(true);
    }
  }, [order, cartCleared, dispatch]);

  useEffect(() => {
    if (!orderId) {
      setError("Missing order ID");
      setLoading(false);
      return;
    }

    let attempts = 0;

    const fetchOrder = async (id) => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          `http://localhost:5000/api/shop/orders/details/${id}`,
          { headers: token ? { Authorization: `Bearer ${token}` } : {} }
        );

        if (res.status === 404) {
          if (attempts < 3) {
            attempts++;
            setTimeout(() => fetchOrder(id), 1200);
            return;
          }
          throw new Error("Order not found");
        }

        if (!res.ok) throw new Error("Failed to fetch order");

        const data = await res.json();
        setOrder(data.data);
        setLoading(false);
      } catch (err) {
        setError(err.message || "Error fetching order");
        setLoading(false);
      }
    };

    fetchOrder(orderId);
  }, [orderId]);

  useEffect(() => {
    if (order) {
      const timer = setTimeout(() => {
        navigate("/shop/orders");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [order, navigate]);

  if (loading)
    return (
      <div className="text-center mt-20">
        <p>Loading order details...</p>
      </div>
    );

  if (error)
    return (
      <div className="text-center mt-20 text-red-600">
        <p>{error}</p>
        <button
          id="view-orders-btn"
          onClick={() => navigate("/shop/orders")}
          className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded"
        >
          View Your Orders
        </button>
      </div>
    );

  return (
    <Card className="mt-10 mx-auto max-w-lg shadow-md p-6 text-center" id={`order-success-card-${order?._id}`}>
      <CardHeader>
        <CardTitle>
          {method === "cod" ? "Order Placed Successfully (Cash on Delivery)" : "Payment Successful!"}
        </CardTitle>
      </CardHeader>

      <CardContent className="mt-4">
        <p className="text-gray-700 mb-6">
          Thank you for your purchase, <strong id="order-id">Order #{order?._id}</strong> has been placed successfully.
        </p>

        <div className="text-left mb-6">
          <p><strong>Total Amount:</strong> Rs. {order?.totalAmount?.toFixed(2) ?? "N/A"}</p>
          <p><strong>Payment Method:</strong> {order?.paymentMethod?.toUpperCase() ?? "N/A"}</p>
          <p><strong>Status:</strong> {order?.orderStatus ?? "N/A"}</p>
          <p><strong>Order Date:</strong> {order?.orderDate ? new Date(order.orderDate).toLocaleString() : "N/A"}</p>
        </div>

        <button
          id="view-orders-btn-bottom"
          onClick={() => navigate("/shop/orders")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
        >
          View Your Orders
        </button>

        <p className="mt-4 text-sm text-gray-500">Redirecting automatically...</p>
      </CardContent>
    </Card>
  );
};

export default PaymentSuccessPage;

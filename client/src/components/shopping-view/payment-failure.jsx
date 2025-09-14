import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";

const PaymentFailurePage = () => {
  const navigate = useNavigate();

  return (
    <Card className="mt-10 mx-auto max-w-lg shadow-md p-6 text-center">
      <CardHeader>
        <CardTitle>Payment Failed</CardTitle>
      </CardHeader>
      <CardContent className="mt-4">
        <p className="text-red-600 mb-6">Unfortunately, your payment could not be processed.</p>
        <button
          onClick={() => navigate("/shop/cart")}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Back to Cart
        </button>
      </CardContent>
    </Card>
  );
};

export default PaymentFailurePage;
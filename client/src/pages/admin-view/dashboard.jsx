import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductImageUpload from "@/components/admin-view/image-upload";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, ShoppingBag, Package, MessageSquare } from "lucide-react";
import {
  addFeatureImage,
  getFeatureImages,
  deleteFeatureImage,
} from "@/store/common-slice";
import { fetchAllUsers } from "@/store/admin/user-slice";
import { getAllOrdersForAdmin } from "@/store/admin/order-slice";
import { fetchAllProducts } from "@/store/admin/products-slice";
import { fetchAllContacts } from "@/store/admin/contact-slice";

const DashboardSummary = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.adminUser);
  const { orderList } = useSelector((state) => state.adminOrder);
  const { productList } = useSelector((state) => state.adminProducts);
  const { messages } = useSelector((state) => state.adminContact);

  useEffect(() => {
    dispatch(fetchAllUsers());
    dispatch(getAllOrdersForAdmin());
    dispatch(fetchAllProducts());
    dispatch(fetchAllContacts());
  }, [dispatch]);

  const summary = [
    {
      label: "Total Users",
      value: users.length,
      icon: <Users className="w-8 h-8 text-blue-600" />,
      bg: "bg-blue-100",
    },
    {
      label: "Total Orders",
      value: orderList.length,
      icon: <ShoppingBag className="w-8 h-8 text-green-600" />,
      bg: "bg-green-100",
    },
    {
      label: "Total Products",
      value: productList.length,
      icon: <Package className="w-8 h-8 text-purple-600" />,
      bg: "bg-purple-100",
    },
    {
      label: "Queries",
      value: messages.length,
      icon: <MessageSquare className="w-8 h-8 text-orange-600" />,
      bg: "bg-orange-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {summary.map((item, index) => (
        <Card
          key={index}
          className={`shadow-md rounded-xl border-l-4 ${item.bg}`}
        >
          <CardContent className="flex items-center justify-between py-6 px-4">
            <div>
              <p className="text-gray-600 text-sm">{item.label}</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">
                {item.value}
              </h3>
            </div>
            <div className="p-3 rounded-full bg-white shadow-inner">{item.icon}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

const AdminDashboard = () => {
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const [lastUploadedUrl, setLastUploadedUrl] = useState("");

  const dispatch = useDispatch();
  const featureImages = useSelector((state) => state.commonFeature.featureImages);
  const { productList } = useSelector((state) => state.adminProducts);
  const { orderList } = useSelector((state) => state.adminOrder);
  const { users } = useSelector((state) => state.adminUser);

  useEffect(() => {
    dispatch(getFeatureImages());
    dispatch(fetchAllProducts());
    dispatch(getAllOrdersForAdmin());
    dispatch(fetchAllUsers());
  }, [dispatch]);

  const handleUploadFeatureImage = async () => {
    if (!uploadedImageUrl) return alert("Please upload an image first.");
    if (uploadedImageUrl === lastUploadedUrl) return alert("This image was already uploaded.");

    setImageLoadingState(true);
    try {
      await dispatch(addFeatureImage(uploadedImageUrl));
      dispatch(getFeatureImages());
      setLastUploadedUrl(uploadedImageUrl);
      setUploadedImageUrl("");
      setImageFile(null);
    } catch (err) {
      console.error(err);
    } finally {
      setImageLoadingState(false);
    }
  };

  const handleDeleteImage = async (id) => {
    if (window.confirm("Are you sure you want to delete this image?")) {
      try {
        await dispatch(deleteFeatureImage(id));
        dispatch(getFeatureImages());
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-10 mt-0">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard summary */}
        <DashboardSummary />

        {/* Product Stock Monitoring */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 border-b pb-2 text-gray-700">
            Products Stock Remaining
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productList.map((product) => (
              <Card key={product._id} className="shadow-md rounded-lg border-l-4 border-purple-300">
                <CardContent className="flex flex-col justify-between p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <p className="text-gray-700 font-semibold">{product.title}</p>
                      <p className="text-gray-500 text-sm">Price: Rs.{product.price}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-sm text-gray-600">Stock Remaining: {product.totalStock}</p>
                    <div className="w-full bg-gray-200 h-2 rounded mt-1">
                      <div
                        className={`h-2 rounded ${
                          product.totalStock <= 5 ? "bg-red-500" : "bg-green-500"
                        }`}
                        style={{ width: `${Math.min((product.totalStock / 100) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Orders */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 border-b pb-2 text-gray-700">
            Recent Orders
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full table-auto bg-white shadow-md rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Order ID</th>
                  <th className="px-4 py-2 text-left">Customer</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Total (Rs.)</th>
                </tr>
              </thead>
              <tbody>
                {orderList.slice(0, 10).map((order) => (
                  <tr key={order._id} className="border-b">
                    <td className="px-4 py-2">{order._id.slice(-6)}</td>
                    <td className="px-4 py-2">
                  <td className="px-4 py-2">{order.userId?.username || "N/A"}</td>

                    </td>
                    <td className="px-4 py-2 capitalize">{order.orderStatus}</td>
                    <td className="px-4 py-2">
                      Rs.{Number(order.totalAmount || order.totalPrice || 0).toFixed(2)}
                    </td>
                  </tr>
                ))}
                {orderList.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center px-4 py-2">
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Feature Image Upload */}
        <div className="bg-white p-6 rounded-lg shadow-lg mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
            Upload Feature Image
          </h2>
          <ProductImageUpload
            imageFile={imageFile}
            setImageFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
            setImageLoadingState={setImageLoadingState}
            imageLoadingState={imageLoadingState}
          />
          <div className="mt-6 flex justify-center">
            <Button
              onClick={handleUploadFeatureImage}
              disabled={
                imageLoadingState ||
                !uploadedImageUrl ||
                uploadedImageUrl === lastUploadedUrl
              }
              className={`w-36 text-lg font-semibold transition-colors duration-300 rounded-md shadow-md ${
                imageLoadingState
                  ? "bg-blue-300 cursor-not-allowed text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              } flex items-center justify-center gap-2`}
            >
              {imageLoadingState ? "Uploading..." : "Upload"}
            </Button>
          </div>

          {featureImages && featureImages.length > 0 && (
            <section className="mt-12">
              <h3 className="text-2xl font-semibold mb-6 text-gray-700 border-b pb-1">
                Feature Images
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {featureImages.map((img) => (
                  <div
                    key={img._id}
                    className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
                  >
                    <img
                      src={img.image}
                      alt="Feature"
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-3 flex justify-center bg-gray-100">
                      <Button
                        size="sm"
                        className="bg-red-600 text-white hover:bg-red-700 shadow-sm transition"
                        onClick={() => handleDeleteImage(img._id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

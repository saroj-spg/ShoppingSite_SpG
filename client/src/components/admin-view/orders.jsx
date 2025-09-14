import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllOrdersForAdmin,
  deleteOrderByAdmin,
  clearAllOrders,
  getOrderDetailsForAdmin,
} from "@/store/admin/order-slice";
import AdminOrderDetailsView from "./orders-details";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { resetOrderDetails } from "@/store/shop/order-slice";

const AdminOrderView = () => {
  const dispatch = useDispatch();
  const { orderList, orderDetails, isLoading } = useSelector((state) => state.adminOrder);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  useEffect(() => {
    dispatch(getAllOrdersForAdmin());
  }, [dispatch]);

  // Only open dialog when explicitly requested
  const handleViewDetailsClick = (id) => {
    dispatch(getOrderDetailsForAdmin(id));
    setOpenDetailsDialog(true);
  };

  const handleDeleteOrder = (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      dispatch(deleteOrderByAdmin(id));
    }
  };

  const handleClearAllOrders = () => {
    if (window.confirm("Are you sure you want to delete ALL orders?")) {
      dispatch(clearAllOrders());
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case "confirmed":
      case "delivered":
        return "bg-green-600 text-white";
      case "pending":
      case "processing":
        return "bg-yellow-600 text-black";
      default:
        return "bg-red-600 text-white";
    }
  };

  return (
    <Card className="max-w-7xl mx-auto my-8 shadow-lg border border-gray-200 rounded-lg">
      <CardHeader className="border-b border-gray-300 px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <CardTitle className="text-xl font-semibold text-gray-800">
          All Orders
        </CardTitle>
        <Button
          onClick={handleClearAllOrders}
          className="bg-red-600 hover:bg-red-700 text-white text-sm rounded-md shadow transition duration-200"
          disabled={isLoading || !orderList.length}
        >
          Clear All Orders
        </Button>
      </CardHeader>

      <CardContent className="p-6 overflow-x-auto">
        <Table className="min-w-full table-auto border border-gray-300 border-collapse">
          <TableHeader>
            <TableRow className="bg-gray-100 border-b border-gray-300">
              <TableHead className="text-left py-3 px-5 border-r border-gray-300 whitespace-nowrap">
                SN
              </TableHead>
              <TableHead className="text-left py-3 px-5 border-r border-gray-300 whitespace-nowrap">
                Order ID
              </TableHead>
              <TableHead className="text-left py-3 px-5 border-r border-gray-300 whitespace-nowrap">
                Order Date
              </TableHead>
              <TableHead className="text-left py-3 px-5 border-r border-gray-300 whitespace-nowrap">
                Status
              </TableHead>
              <TableHead className="text-right py-3 px-5 border-r border-gray-300 whitespace-nowrap">
                Amount
              </TableHead>
              <TableHead className="text-center py-3 px-5 whitespace-nowrap">
                View Details
              </TableHead>
              <TableHead className="text-center py-3 px-5 whitespace-nowrap">
                Delete
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {orderList && orderList.length > 0 ? (
              orderList.map((order, idx) => (
                <TableRow
                  key={order._id}
                  className="hover:bg-gray-50 border-b border-gray-200"
                >
                  <TableCell className="py-3 px-5 border-r border-gray-300 font-mono text-gray-700 whitespace-nowrap">
                    {idx + 1}
                  </TableCell>
                  <TableCell className="py-3 px-5 border-r border-gray-300 font-mono text-gray-700 whitespace-nowrap">
                    {order._id.slice(0, 8)}
                  </TableCell>
                  <TableCell className="py-3 px-5 border-r border-gray-300 text-gray-700 whitespace-nowrap">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="py-3 px-5 border-r border-gray-300">
                    <Badge
                      className={`capitalize px-3 py-1 rounded ${getStatusBadgeClass(
                        order.orderStatus
                      )}`}
                    >
                      {order.orderStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-3 px-5 border-r border-gray-300 font-semibold text-gray-800 whitespace-nowrap text-right">
                    Rs. {order.totalAmount?.toFixed(2)}
                  </TableCell>
                  <TableCell className="py-3 px-5 text-center whitespace-nowrap">
                    <Button
                      onClick={() => handleViewDetailsClick(order._id)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md shadow transition duration-200"
                      aria-label={`View details for order ${order._id}`}
                      disabled={isLoading}
                    >
                      View Details
                    </Button>
                  </TableCell>
                  <TableCell className="py-3 px-5 text-center whitespace-nowrap">
                    <Button
                      onClick={() => handleDeleteOrder(order._id)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-md shadow transition duration-200"
                      aria-label={`Delete order ${order._id}`}
                      disabled={isLoading}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-10 text-gray-500 font-medium"
                >
                  No orders found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <Dialog
          open={openDetailsDialog}
          onOpenChange={(open) => {
            setOpenDetailsDialog(open);
            if (!open) {
              dispatch(resetOrderDetails());
            }
          }}
        >
          <DialogContent className="p-0 max-h-[90vh] overflow-y-auto rounded-xl">
            <AdminOrderDetailsView
              orderDetails={orderDetails}
              onClose={() => setOpenDetailsDialog(false)}
            />
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default AdminOrderView;
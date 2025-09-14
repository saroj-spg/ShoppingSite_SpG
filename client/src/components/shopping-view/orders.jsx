import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "../ui/table";
import { Button } from "../ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import ShoppingOrdersDetailsView from "./orders-details";
import { useDispatch, useSelector } from "react-redux";
import {
  getOrderDetails,
  getAllOrderByUser,
  resetOrderDetails,
  deleteOrder,
  clearOrdersByUser,
} from "@/store/shop/order-slice";
import { Badge } from "@/components/ui/badge";
import { FaTrash } from "react-icons/fa";

const ShoppingOrders = () => {
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { orderList, orderDetails } = useSelector((state) => state.shopOrder);

  useEffect(() => {
    if (user && (user._id || user.id)) {
      dispatch(getAllOrderByUser(user._id || user.id));
    }
  }, [user, dispatch]);

  useEffect(() => {
    if (
      orderDetails &&
      selectedOrderId &&
      String(orderDetails._id) === String(selectedOrderId)
    ) {
      setOpenDetailsDialog(true);
    }
  }, [orderDetails, selectedOrderId]);

  const handleFetchOrderDetails = (orderId) => {
  setSelectedOrderId(orderId);
  setOpenDetailsDialog(true); 
  dispatch(getOrderDetails(orderId));
};

  const handleDeleteOrder = (orderId) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      dispatch(deleteOrder(orderId)).then(() => {
        if (selectedOrderId === orderId) {
          handleDialogClose();
        }
      });
    }
  };

  const handleClearOrders = () => {
    if (user && (user._id || user.id)) {
      if (window.confirm("Are you sure you want to clear all orders?")) {
        dispatch(clearOrdersByUser(user._id || user.id)).then(() => {
          handleDialogClose();
        });
      }
    }
  };

  const handleDialogClose = () => {
    setOpenDetailsDialog(false);
    setSelectedOrderId(null);
    dispatch(resetOrderDetails());
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Order History</CardTitle>
        {orderList && orderList.length > 0 && (
          <Button
            variant="outline"
            className="ml-auto"
            onClick={handleClearOrders}
          >
            Clear All Orders
          </Button>
        )}
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Order ID</TableHead>
              <TableHead className="w-[100px]">Order Date</TableHead>
              <TableHead className="w-[100px]">Order Status</TableHead>
              <TableHead className="w-[100px]">Order Amount</TableHead>
              <TableHead className="sr-only">Details</TableHead>
              <TableHead className="w-[50px] text-center">Delete</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {orderList && orderList.length > 0 ? (
              orderList.map((order) => (
                <TableRow key={order._id}>
                  <TableCell className="font-medium">#{order._id}</TableCell>
                  <TableCell>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : order.orderDate
                      ? new Date(order.orderDate).toLocaleDateString()
                      : "N/A"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`capitalize py-1 px-3 ${
                        order.orderStatus === "confirmed"
                          ? "bg-green-600"
                          : order.orderStatus === "pending"
                          ? "bg-yellow-600"
                          : order.orderStatus === "cancelled"
                          ? "bg-red-600"
                          : "bg-blue-600"
                      }`}
                    >
                      {order.orderStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    Rs.{Number(order.totalAmount).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Button
                      onClick={() => handleFetchOrderDetails(order._id)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      View Details
                    </Button>
                  </TableCell>
                  <TableCell className="text-center">
                    <Button
                      variant="ghost"
                      onClick={() => handleDeleteOrder(order._id)}
                      className="p-2 "
                    >
                      <FaTrash className="text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  No orders found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
      <Dialog open={openDetailsDialog} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-[600px] p-0 rounded-2xl shadow-xl bg-white">
          <ShoppingOrdersDetailsView
            orderId={selectedOrderId}
            onClose={handleDialogClose}
          />
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default ShoppingOrders;
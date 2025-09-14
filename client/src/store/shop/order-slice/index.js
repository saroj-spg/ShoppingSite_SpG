import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  orderId: null,
  orderList: [],
  orderDetails: null,
  error: null,
  paymentUrl: null,
};

export const createNewOrder = createAsyncThunk(
  "order/createNewOrder",
  async (orderData) => {
    const response = await fetch("http://localhost:5000/api/shop/orders/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });
    if (!response.ok) {
      throw new Error("Failed to create order");
    }
    const data = await response.json();
    return data;
  }
);

export const getAllOrderByUser = createAsyncThunk(
  "order/getAllOrderByUser",
  async (userId) => {
    if (!userId) return { data: [] };
    const response = await fetch(`http://localhost:5000/api/shop/orders/list/${userId}`);
    if (!response.ok) throw new Error("Failed to fetch orders");
    const data = await response.json();
    return data;
  }
);

export const getOrderDetails = createAsyncThunk(
  "order/getOrderDetails",
  async (id) => {
    if (!id) throw new Error("Order ID is required");
    const response = await fetch(`http://localhost:5000/api/shop/orders/details/${id}`);
    if (!response.ok) throw new Error("Failed to fetch order details");
    const data = await response.json();
    return data?.data || data;
  }
);

export const deleteOrder = createAsyncThunk(
  "order/deleteOrder",
  async (orderId) => {
    const response = await fetch(`http://localhost:5000/api/shop/orders/${orderId}`, {
      method: "DELETE",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to delete order");
    return { orderId };
  }
);

export const clearOrdersByUser = createAsyncThunk(
  "order/clearOrdersByUser",
  async (userId) => {
    const response = await fetch(`http://localhost:5000/api/shop/orders/clear/${userId}`, {
      method: "DELETE",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to clear orders");
    return { userId };
  }
);

const shoppingOrderSlice = createSlice({
  name: "shopOrder",
  initialState,
  reducers: {
    resetOrderDetails: (state) => {
      state.orderDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createNewOrder.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createNewOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.paymentUrl = action.payload?.paymentUrl || null;
        state.orderId = action.payload?.orderId || null;
        if (state.orderId) {
          sessionStorage.setItem("currentorderId", JSON.stringify(state.orderId));
        }
      })
      .addCase(createNewOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to create order";
        state.orderId = null;
      })
      .addCase(getAllOrderByUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAllOrderByUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderList = action.payload?.data || [];
      })
      .addCase(getAllOrderByUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to fetch orders";
      })
      .addCase(getOrderDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getOrderDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderDetails = action.payload || null;
      })
      .addCase(getOrderDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to fetch order details";
        state.orderDetails = null;
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orderList = state.orderList.filter(order => order._id !== action.payload.orderId);
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(clearOrdersByUser.fulfilled, (state) => {
        state.orderList = [];
      });
  },
});

export const { resetOrderDetails } = shoppingOrderSlice.actions;
export default shoppingOrderSlice.reducer;

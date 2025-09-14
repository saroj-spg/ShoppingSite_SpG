import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  orderList: [],
  orderDetails: null,
  isLoading: false,
};

export const getAllOrdersForAdmin = createAsyncThunk(
  "orders/getAllOrdersForAdmin",
  async () => {
    const response = await fetch("http://localhost:5000/api/admin/orders/get");
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch orders");
    return data.orders;
  }
);

export const getOrderDetailsForAdmin = createAsyncThunk(
  "orders/getOrderDetailsForAdmin",
  async (id) => {
    const response = await fetch(`http://localhost:5000/api/admin/orders/details/${id}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch order details");
    return data.order;
  }
);

export const updateOrderStatus = createAsyncThunk(
  "orders/updateOrderStatus",
  async ({ id, status }) => {
    const response = await fetch(`http://localhost:5000/api/admin/orders/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to update status");
    return data.order;
  }
);

export const deleteOrderByAdmin = createAsyncThunk(
  "orders/deleteOrderByAdmin",
  async (id) => {
    const response = await fetch(`http://localhost:5000/api/admin/orders/${id}`, {
      method: "DELETE",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to delete order");
    return id; 
  }
);


export const clearAllOrders = createAsyncThunk(
  "orders/clearAllOrders",
  async () => {
    const response = await fetch("http://localhost:5000/api/admin/orders", {
      method: "DELETE",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to clear orders");
    return true;
  }
);

const adminOrderSlice = createSlice({
  name: "adminOrder",
  initialState,
  reducers: {
    resetOrderDetails: (state) => {
      state.orderDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllOrdersForAdmin.pending, (state) => {
        state.isLoading = true;
        state.orderList = [];
      })
      .addCase(getAllOrdersForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderList = action.payload;
      })
      .addCase(getAllOrdersForAdmin.rejected, (state) => {
        state.isLoading = false;
        state.orderList = [];
      })

      .addCase(getOrderDetailsForAdmin.pending, (state) => {
        state.isLoading = true;
        state.orderDetails = null;
      })
      .addCase(getOrderDetailsForAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderDetails = action.payload;
      })
      .addCase(getOrderDetailsForAdmin.rejected, (state) => {
        state.isLoading = false;
        state.orderDetails = null;
      })

      .addCase(updateOrderStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderDetails = action.payload;
      })
      .addCase(updateOrderStatus.rejected, (state) => {
        state.isLoading = false;
      })

     
      .addCase(deleteOrderByAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteOrderByAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
 
        state.orderList = state.orderList.filter(order => order._id !== action.payload);
   
        if (state.orderDetails && state.orderDetails._id === action.payload) {
          state.orderDetails = null;
        }
      })
      .addCase(deleteOrderByAdmin.rejected, (state) => {
        state.isLoading = false;
      })

      // Handle clear all orders
      .addCase(clearAllOrders.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(clearAllOrders.fulfilled, (state) => {
        state.isLoading = false;
        state.orderList = [];
        state.orderDetails = null;
      })
      .addCase(clearAllOrders.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { resetOrderDetails } = adminOrderSlice.actions;
export default adminOrderSlice.reducer;
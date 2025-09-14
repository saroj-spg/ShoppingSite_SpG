import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  cartItems: [],
  totalQuantity: 0,
  totalPrice: 0,
  error: null,
};

const updateCartState = (state, items) => {
  state.cartItems = items;
  state.totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  state.totalPrice = items.reduce(
    (sum, item) =>
      sum +
      ((item.salesPrice && item.salesPrice > 0 ? item.salesPrice : item.price || 0) * item.quantity),
    0
  );
};

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, productId, quantity }) => {
    const res = await fetch("http://localhost:5000/api/shop/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, productId, quantity }),
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to add to cart");
    return await res.json();
  }
);

export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItems",
  async (userId) => {
    const res = await fetch(`http://localhost:5000/api/shop/cart/get/${userId}`, {
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to fetch cart items");
    return await res.json();
  }
);

export const updateCartItemQty = createAsyncThunk(
  "cart/updateCartItemQty",
  async ({ userId, productId, quantity }) => {
    const res = await fetch(`http://localhost:5000/api/shop/cart/update-cart`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, productId, quantity }),
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to update cart item");
    return await res.json();
  }
);

export const deleteCartItem = createAsyncThunk(
  "cart/deleteCartItem",
  async ({ userId, productId }) => {
    const res = await fetch(`http://localhost:5000/api/shop/cart/delete/${userId}/${productId}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to delete cart item");
    return await res.json();
  }
);

export const clearCartOnServer = createAsyncThunk(
  "cart/clearCartOnServer",
  async (userId) => {
    const res = await fetch(`http://localhost:5000/api/shop/cart/clear/${userId}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to clear cart");
    return await res.json();
  }
);

const shoppingCartSlice = createSlice({
  name: "shoppingCart",
  initialState,
  reducers: {
    clearCart(state) {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      state.error = null;
      localStorage.removeItem("cartItems");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.data?.items) {
          updateCartState(state, action.payload.data.items);
        }
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })

      .addCase(fetchCartItems.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.data?.items) {
          updateCartState(state, action.payload.data.items);
        }
      })
      .addCase(fetchCartItems.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })

      .addCase(updateCartItemQty.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateCartItemQty.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.data?.items) {
          updateCartState(state, action.payload.data.items);
        }
      })
      .addCase(updateCartItemQty.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })

      .addCase(deleteCartItem.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.data?.items) {
          updateCartState(state, action.payload.data.items);
        } else {
          state.cartItems = [];
          state.totalQuantity = 0;
          state.totalPrice = 0;
        }
      })
      .addCase(deleteCartItem.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })

      .addCase(clearCartOnServer.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(clearCartOnServer.fulfilled, (state) => {
        state.isLoading = false;
        state.cartItems = [];
        state.totalQuantity = 0;
        state.totalPrice = 0;
      })
      .addCase(clearCartOnServer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearCart } = shoppingCartSlice.actions;
export default shoppingCartSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  productList: [],
  error: null,
  productDetails: null,
};

export const fetchAllFilteredProducts = createAsyncThunk(
  "shop/products/fetchAllFilteredProducts",
  async ({ filterParams = {}, sortParams = "" }) => {
    const query = new URLSearchParams({
      ...filterParams,
      sortBy: sortParams || "",
    });

    const url = `http://localhost:5000/api/shop/products/get?${query.toString()}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await response.json();
    return data;
  }
);

export const fetchProductDetails = createAsyncThunk(
  "shop/products/fetchProductDetails",
  async (id) => {
    if (!id) throw new Error("Invalid product ID");
    const url = `http://localhost:5000/api/shop/products/get/${id}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return await response.json();
  }
);

const shoppingProductsSlice = createSlice({
  name: "shopProducts",
  initialState,
  reducers: {
    setProductsDetails: (state) => {
      state.productDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllFilteredProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllFilteredProducts.fulfilled, (state, action) => {
        if (action.payload && action.payload.data) {
          state.productList = action.payload.data;
        } else {
          state.productList = action.payload;
        }
        state.isLoading = false;
      })
      .addCase(fetchAllFilteredProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        if (action.payload && action.payload.data) {
          state.productDetails = action.payload.data;
        } else {
          state.productDetails = action.payload;
        }
        state.isLoading = false;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { setProductsDetails } = shoppingProductsSlice.actions;

export default shoppingProductsSlice.reducer;

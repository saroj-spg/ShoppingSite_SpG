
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

    const response = await fetch(
      `http://localhost:5000/api/shop/products/get?${query.toString()}`
    );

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

    const response = await fetch(
      `http://localhost:5000/api/shop/products/get/${id}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch product details");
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
        state.productList =
          action.payload?.data && Array.isArray(action.payload.data)
            ? action.payload.data
            : [];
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
        state.productDetails =
          action.payload?.data ? action.payload.data : null;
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

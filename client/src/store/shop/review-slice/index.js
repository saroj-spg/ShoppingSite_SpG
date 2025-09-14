import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  error: null,
  reviews: [],
};

// Async thunk for adding a review
export const addProductReview = createAsyncThunk(
  "review/addProductReview",
  async ({ productId, userId, username, rating, comment }) => {
    const res = await fetch("http://localhost:5000/api/shop/review/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, userId, username, rating, comment }),
    });
    if (!res.ok) throw new Error("Failed to add product review");
    const data = await res.json();
    return data.data;
  }
);

// Async thunk for fetching reviews
export const fetchProductReviews = createAsyncThunk(
  "review/fetchProductReviews",
  async (productId) => {
    const res = await fetch(`http://localhost:5000/api/shop/review/${productId}`);
    if (!res.ok) throw new Error("Failed to fetch product reviews");
    const data = await res.json();
    return data.data; 
  }
);

const reviewSlice = createSlice({
  name: "review",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addProductReview.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addProductReview.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviews.push(action.payload);
      })
      .addCase(addProductReview.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(fetchProductReviews.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductReviews.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchProductReviews.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export default reviewSlice.reducer;
export const selectReviews = (state) => state.shopReview.reviews;
export const selectIsLoading = (state) => state.shopReview.isLoading;
export const selectError = (state) => state.shopReview.error;
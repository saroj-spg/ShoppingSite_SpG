import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Initial state
const initialState = {
  searchResults: [],
  isLoading: false,
  error: null,
  searchParams: null,
  sortParam: null,
};

// Async thunk for fetching search results
export const getSearchResults = createAsyncThunk(
  "search/getSearchResults",
  async (keyword, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/shop/search?keyword=${encodeURIComponent(keyword)}`
      );
      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || "Search failed");
      }

      return data.searchResults;
    } catch (error) {
      return rejectWithValue(error.message || "Network error");
    }
  }
);

// Redux slice
const searchSlice = createSlice({
  name: "searchSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSearchResults.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getSearchResults.fulfilled, (state, action) => {
        state.searchResults = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(getSearchResults.rejected, (state, action) => {
        state.searchResults = [];
        state.isLoading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export default searchSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  featureImages: [],
  isLoading: false,
  error: null,
};

export const getFeatureImages = createAsyncThunk(
  "featureImages/getFeatureImages",
  async () => {
    const response = await fetch(`http://localhost:5000/api/common/feature/get`);
    if (!response.ok) {
      throw new Error("Failed to fetch feature images");
    }
    return await response.json(); // Expecting { data: [...] }
  }
);

export const addFeatureImage = createAsyncThunk(
  "featureImages/addFeatureImage",
  async (image) => {
    const response = await fetch(`http://localhost:5000/api/common/feature/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ image }),
    });
    if (!response.ok) {
      throw new Error("Failed to add feature image");
    }
    return await response.json(); 
  }
);

export const deleteFeatureImage = createAsyncThunk(
  "featureImages/deleteFeatureImage",
  async (id) => {
    const response = await fetch(`http://localhost:5000/api/common/feature/delete/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete feature image");
    }
    return id; 
  }
);

const commonFeatureSlice = createSlice({
  name: "commonFeature",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET feature images
      .addCase(getFeatureImages.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getFeatureImages.fulfilled, (state, action) => {
        state.featureImages = action.payload.data;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(getFeatureImages.rejected, (state, action) => {
        state.featureImages = [];
        state.isLoading = false;
        state.error = action.error.message;
      })
  
      .addCase(addFeatureImage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addFeatureImage.fulfilled, (state, action) => {
        state.featureImages.push(action.payload.data);
        state.isLoading = false;
        state.error = null;
      })
      .addCase(addFeatureImage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
   
      .addCase(deleteFeatureImage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteFeatureImage.fulfilled, (state, action) => {
        state.featureImages = state.featureImages.filter(
          (img) => img._id !== action.payload
        );
        state.isLoading = false;
        state.error = null;
      })
      .addCase(deleteFeatureImage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export default commonFeatureSlice.reducer;

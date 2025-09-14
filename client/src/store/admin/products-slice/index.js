import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  productList: [],
};

// Fetch all products
export const fetchAllProducts = createAsyncThunk(
  "admin/products/fetchAllProducts",
  async () => {
    const response = await fetch("http://localhost:5000/api/admin/products/get");
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return await response.json();
  }
);


export const addNewProduct = createAsyncThunk(
  "admin/products/addNewProduct",
  async (formData) => {
    let result;
    if (formData instanceof FormData) {
      result = await fetch("http://localhost:5000/api/admin/products/add", {
        method: "POST",
        body: formData,
      
      });
    } else {
      result = await fetch("http://localhost:5000/api/admin/products/add", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
      });
    }
    if (!result.ok) {
      throw new Error("Failed to add new product");
    }
    return await result.json();
  }
);

// Edit product (supports FormData and JSON)
export const editProduct = createAsyncThunk(
  "admin/products/editProduct",
  async ({ id, formData }) => {
    let result;
    if (formData instanceof FormData) {
      result = await fetch(
        `http://localhost:5000/api/admin/products/edit/${id}`,
        {
          method: "PUT",
          body: formData,
    
        }
      );
    } else {
      result = await fetch(
        `http://localhost:5000/api/admin/products/edit/${id}`,
        {
          method: "PUT",
          body: JSON.stringify(formData),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }
    if (!result.ok) {
      throw new Error("Failed to edit product");
    }
    return await result.json();
  }
);

export const deleteProduct = createAsyncThunk(
  "admin/products/deleteProduct",
  async (id) => {
    const result = await fetch(
      `http://localhost:5000/api/admin/products/delete/${id}`,
      {
        method: "DELETE",
      }
    );
    if (!result.ok) {
      throw new Error("Failed to delete product");
    }
    return await result.json();
  }
);

const adminProductsSlice = createSlice({
  name: "adminProducts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        console.log("Fetched products:", action.payload.data);
        state.isLoading = false;
        state.productList = action.payload.data;
      })
      .addCase(fetchAllProducts.rejected, (state) => {
        state.isLoading = false;
        state.productList = [];
      })
      .addCase(addNewProduct.fulfilled, (state, action) => {
        if (action.payload?.data) {
          state.productList.push(action.payload.data);
        }
      });
  },
});

export default adminProductsSlice.reducer;
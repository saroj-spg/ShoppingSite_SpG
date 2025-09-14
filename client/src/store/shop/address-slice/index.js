import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const initialState = {
  isLoading: false,
  addresses: [],
  error: null,
};

export const addNewAddress = createAsyncThunk(
  'shop/address/addNewAddress',
  async ({ userId, ...payload }) => {
    const response = await fetch('http://localhost:5000/api/shop/address/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, ...payload }),
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.message || 'Failed to add address');
    }

    return await response.json();
  }
);

export const fetchAllAddresses = createAsyncThunk(
  'shop/address/fetchAllAddresses',
  async (userId) => {
    const response = await fetch(`http://localhost:5000/api/shop/address/get/${userId}`);

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.message || 'Failed to fetch addresses');
    }

    return await response.json();
  }
);

export const editAddress = createAsyncThunk(
  'shop/address/editAddress',
  async ({ userId, addressId, ...payload }) => {
    const response = await fetch(`http://localhost:5000/api/shop/address/edit/${addressId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, ...payload }),
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.message || 'Failed to update address');
    }

    return await response.json();
  }
);

export const deleteAddress = createAsyncThunk(
  'shop/address/deleteAddress',
  async ({ userId, addressId }) => {
    const response = await fetch(
      `http://localhost:5000/api/shop/address/delete/${addressId}?userId=${userId}`,
      {
        method: 'DELETE',
      }
    );

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.message || 'Failed to delete address');
    }

    return await response.json();
  }
);

const addressSlice = createSlice({
  name: 'shopAddress',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addNewAddress.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addNewAddress.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success) {
          state.addresses.push(action.payload.address);
          
        } else {
          
          toast.error(state.error);
        }
      })
      .addCase(addNewAddress.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
        toast.error(action.error.message);
      })
      .addCase(fetchAllAddresses.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllAddresses.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success) {
          state.addresses = action.payload.addresses;
        } else {
         
          toast.error(state.error);
        }
      })
      .addCase(fetchAllAddresses.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
        toast.error(action.error.message);
      })
      .addCase(editAddress.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(editAddress.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success) {
          const updatedAddress = action.payload.address;
          const index = state.addresses.findIndex(addr => addr._id === updatedAddress._id);
          if (index !== -1) {
            state.addresses[index] = updatedAddress;
          }
         
        } else {
      
          toast.error(state.error);
        }
      })
      .addCase(editAddress.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
        toast.error(action.error.message);
      })
      .addCase(deleteAddress.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteAddress.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success) {
          const deletedId = action.payload.deletedAddressId;
          state.addresses = state.addresses.filter(addr => addr._id !== deletedId);
         
        } else {
       
          toast.error(state.error);
        }
      })
      .addCase(deleteAddress.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
        toast.error(action.error.message);
      });
  },
});

export default addressSlice.reducer;

export const selectAddresses = (state) => state.shopAddress.addresses;
export const selectLoading = (state) => state.shopAddress.isLoading;
export const selectError = (state) => state.shopAddress.error;

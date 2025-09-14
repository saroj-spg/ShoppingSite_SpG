import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchAllUsers = createAsyncThunk(
  'admin/users/getAllUsers',
  async () => {
    const res = await fetch('http://localhost:5000/api/admin/users/get', {
      credentials: 'include',
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Failed to fetch users');
    }
    return data.users;
  }
);

export const deleteUser = createAsyncThunk(
  'admin/users/deleteUser',
  async (userId) => {
    const res = await fetch(`http://localhost:5000/api/admin/users/delete/${userId}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Failed to delete user');
    }
    return userId;
  }
);

export const updateUser = createAsyncThunk(
  'admin/users/updateUser',
  async ({ userId, updateData }) => {
    const res = await fetch(`http://localhost:5000/api/admin/users/update/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(updateData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Failed to update user');
    }
    return data.user;
  }
);

const adminUserSlice = createSlice({
  name: 'adminUser',
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch users
      .addCase(fetchAllUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch users';
      })

      // Delete user
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter((user) => user._id !== action.payload);
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to delete user';
      })

      // Update user
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.map((user) =>
          user._id === action.payload._id ? action.payload : user
        );
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update user';
      });
  },
});

export default adminUserSlice.reducer;

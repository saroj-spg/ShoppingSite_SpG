import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Submit contact message
export const submitContactMessage = createAsyncThunk(
  'admin/contact/submitMessage',
  async (formData) => {
    try {
      const res = await fetch('http://localhost:5000/api/admin/contacts/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to send message');
      return data.message;
    } catch (error) {
      throw new Error(error.message || 'Failed to send message');
    }
  }
);

// Fetch all contact messages
export const fetchAllContacts = createAsyncThunk(
  'admin/fetchAllContacts',
  async () => {
    try {
      const res = await fetch('http://localhost:5000/api/admin/contacts/get-all', {
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error fetching contacts');
      return data.messages;
    } catch (error) {
      throw new Error(error.message || 'Error fetching contacts');
    }
  }
);

// Delete contact message
export const deleteContact = createAsyncThunk(
  'admin/contact/deleteContact',
  async (contactId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/contacts/delete/${contactId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete contact');
      return contactId;
    } catch (error) {
      throw new Error(error.message || 'Failed to delete contact');
    }
  }
);

const AdminContactSlice = createSlice({
  name: 'adminContact',
  initialState: {
    messages: [],
    loading: false,
    error: null,
    submitting: false,
    submitSuccess: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch contacts
      .addCase(fetchAllContacts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllContacts.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload;
      })
      .addCase(fetchAllContacts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Submit message
      .addCase(submitContactMessage.pending, (state) => {
        state.submitting = true;
        state.submitSuccess = null;
        state.error = null;
      })
      .addCase(submitContactMessage.fulfilled, (state, action) => {
        state.submitting = false;
        state.submitSuccess = action.payload;
      })
      .addCase(submitContactMessage.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.error.message;
      })

      // Delete contact
      .addCase(deleteContact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = state.messages.filter((msg) => msg._id !== action.payload);
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default AdminContactSlice.reducer;

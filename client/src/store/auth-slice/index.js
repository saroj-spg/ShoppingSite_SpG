
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   isAuthenticated: false,
//   isLoading: true,
//   user: {}
// };

// // Register User Thunk
// export const registerUser = createAsyncThunk('/auth/register',
//   async (FormData) => {
//     const response = await fetch('http://localhost:5000/api/auth/register', {
//       method: 'POST',
//       credentials: "include",
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify(FormData)
//     });
//     return await response.json();
//   }
// );

// // Login User Thunk
// export const loginUser = createAsyncThunk('/auth/login',
//   async (FormData) => {
//     const response = await fetch('http://localhost:5000/api/auth/login', {
//       method: 'POST',
//       credentials: "include",
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify(FormData)
//     });
//     return await response.json();
//   }
// );

// // Logout User Thunk
// export const logoutUser = createAsyncThunk('/auth/logout', async (_, { rejectWithValue }) => {
//   try {
//     const response = await fetch('http://localhost:5000/api/auth/logout', {
//       method: 'GET',
//       credentials: "include", 
//     });

//     if (!response.ok) {
//       const errorText = await response.text();  
//       throw new Error(`Logout failed: ${errorText}`);
//     }

//     const contentType = response.headers.get('Content-Type');
//     if (!contentType?.includes('application/json')) {
//       throw new Error('Invalid response format. Expected JSON.');
//     }

//     const data = await response.json();

//     if (data.success) {
//       return data; 
//     } else {
//       throw new Error(data.message || 'Logout failed with unknown error.');
//     }
//   } catch (error) {
//     console.error('Logout error:', error);
//     return rejectWithValue(error.message || 'Network error');
//   }
// });

// // Check Auth Thunk
// export const checkAuth = createAsyncThunk('/auth/check-auth',
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await fetch('http://localhost:5000/api/auth/check-auth', {
//         method: 'GET',
//         credentials: 'include',
//         headers: {
//           'Cache-Control': 'no-cache, no-store, must-revalidate, proxy-revalidate',
//         }
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         return rejectWithValue(data.message || 'Authentication failed');
//       }

//       return data;
//     } catch (error) {
//       return rejectWithValue(error.message || 'Network error');
//     }
//   }
// );

// // Forgot Password - Send OTP
// export const forgotPassword = createAsyncThunk('/auth/forgot-password',
//   async ({ email }, { rejectWithValue }) => {
//     try {
//       const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email })
//       });
//       const data = await response.json();
//       if (!response.ok) return rejectWithValue(data);
//       return data;
//     } catch (error) {
//       return rejectWithValue({ message: error.message || 'Network error' });
//     }
//   }
// );

// // Verify OTP
// export const verifyOtp = createAsyncThunk('/auth/verify-otp',
//   async ({ email, otp }, { rejectWithValue }) => {
//     try {
//       const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, otp })
//       });
//       const data = await response.json();
//       if (!response.ok) return rejectWithValue(data);
//       return data;
//     } catch (error) {
//       return rejectWithValue({ message: error.message || 'Network error' });
//     }
//   }
// );

// // Reset Password
// export const resetPassword = createAsyncThunk('/auth/reset-password',
//   async ({ email, otp, newPassword }, { rejectWithValue }) => {
//     try {
//       const response = await fetch('http://localhost:5000/api/auth/reset-password', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, otp, newPassword })
//       });
//       const data = await response.json();
//       if (!response.ok) return rejectWithValue(data);
//       return data;
//     } catch (error) {
//       return rejectWithValue({ message: error.message || 'Network error' });
//     }
//   }
// );

// export function authMiddleware() {
//   return async (dispatch) => {
//     dispatch(checkAuth());
//   };
// }

// // Auth Slice
// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     setUser: (state, action) => {
//       state.user = action.payload;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // Register
//       .addCase(registerUser.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.isAuthenticated = action.payload.success ? true : false;
//         state.user = action.payload.user || {};
//       })
//       .addCase(registerUser.rejected, (state) => {
//         state.isLoading = false;
//         state.isAuthenticated = false;
//         state.user = {};
//       })

//       // Login
//       .addCase(loginUser.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.isAuthenticated = action.payload.success ? true : false;
//         state.user = action.payload.user || {};

//         if (action.payload.success) {
//           localStorage.setItem("user", JSON.stringify(action.payload.user));
//         }
//       })
//       .addCase(loginUser.rejected, (state) => {
//         state.isLoading = false;
//         state.isAuthenticated = false;
//         state.user = {};
//       })

//       // Check Auth
//       .addCase(checkAuth.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(checkAuth.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.isAuthenticated = !!action.payload.success;
//         state.user = action.payload.user || {};
//       })
//       .addCase(checkAuth.rejected, (state) => {
//         state.isLoading = false;
//         state.isAuthenticated = false;
//         state.user = {};
//       })

//       // Logout
//       .addCase(logoutUser.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(logoutUser.fulfilled, (state) => {
//         state.isLoading = false;
//         state.isAuthenticated = false;
//         state.user = {};
//         localStorage.removeItem("user");
//       })
//       .addCase(logoutUser.rejected, (state) => {
//         state.isLoading = false;
//         state.isAuthenticated = false;
//         state.user = {};
//       })

//       // Forgot Password
//       .addCase(forgotPassword.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(forgotPassword.fulfilled, (state) => {
//         state.isLoading = false;
//       })
//       .addCase(forgotPassword.rejected, (state) => {
//         state.isLoading = false;
//       })

//       // Verify OTP
//       .addCase(verifyOtp.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(verifyOtp.fulfilled, (state) => {
//         state.isLoading = false;
//       })
//       .addCase(verifyOtp.rejected, (state) => {
//         state.isLoading = false;
//       })

//       // Reset Password
//       .addCase(resetPassword.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(resetPassword.fulfilled, (state) => {
//         state.isLoading = false;
//       })
//       .addCase(resetPassword.rejected, (state) => {
//         state.isLoading = false;
//       });
//   }
// });

// export const { setUser } = authSlice.actions;
// export default authSlice.reducer;
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  isLoading: true,
  user: {}
};

// Register User Thunk
export const registerUser = createAsyncThunk('/auth/register',
  async (FormData) => {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      credentials: "include",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(FormData)
    });
    return await response.json();
  }
);

// Login User Thunk
export const loginUser = createAsyncThunk('/auth/login',
  async (FormData) => {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      credentials: "include",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(FormData)
    });
    return await response.json();
  }
);

// Logout User Thunk
export const logoutUser = createAsyncThunk('/auth/logout', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch('http://localhost:5000/api/auth/logout', {
      method: 'GET',
      credentials: "include", 
    });

    if (!response.ok) {
      const errorText = await response.text();  
      throw new Error(`Logout failed: ${errorText}`);
    }

    const contentType = response.headers.get('Content-Type');
    if (!contentType?.includes('application/json')) {
      throw new Error('Invalid response format. Expected JSON.');
    }

    const data = await response.json();

    if (data.success) {
      return data; 
    } else {
      throw new Error(data.message || 'Logout failed with unknown error.');
    }
  } catch (error) {
    console.error('Logout error:', error);
    return rejectWithValue(error.message || 'Network error');
  }
});

// Check Auth Thunk
export const checkAuth = createAsyncThunk('/auth/check-auth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/check-auth', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate, proxy-revalidate',
        }
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Authentication failed');
      }

      return data;
    } catch (error) {
      return rejectWithValue(error.message || 'Network error');
    }
  }
);

// Forgot Password - Send OTP
export const forgotPassword = createAsyncThunk('/auth/forgot-password',
  async ({ email }, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data);
      return data;
    } catch (error) {
      return rejectWithValue({ message: error.message || 'Network error' });
    }
  }
);

// Verify OTP
export const verifyOtp = createAsyncThunk('/auth/verify-otp',
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data);
      return data;
    } catch (error) {
      return rejectWithValue({ message: error.message || 'Network error' });
    }
  }
);

// Reset Password
export const resetPassword = createAsyncThunk('/auth/reset-password',
  async ({ email, otp, newPassword }, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword })
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data);
      return data;
    } catch (error) {
      return rejectWithValue({ message: error.message || 'Network error' });
    }
  }
);

export function authMiddleware() {
  return async (dispatch) => {
    dispatch(checkAuth());
  };
}

// Auth Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = action.payload.success ? true : false;
        state.user = action.payload.user || {};
      })
      .addCase(registerUser.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = {};
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = action.payload.success ? true : false;
        state.user = action.payload.user || {};

        if (action.payload.success) {
          localStorage.setItem("user", JSON.stringify(action.payload.user));
        }
      })
      .addCase(loginUser.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = {};
      })

      // Check Auth
      .addCase(checkAuth.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = !!action.payload.success;
        state.user = action.payload.user || {};
      })
      .addCase(checkAuth.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = {};
      })

      // Logout
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = {};
        localStorage.removeItem("user");
      })
      .addCase(logoutUser.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = {};
      })

      // Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(forgotPassword.rejected, (state) => {
        state.isLoading = false;
      })

      // Verify OTP
      .addCase(verifyOtp.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {  
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user || {};
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(verifyOtp.rejected, (state) => {
        state.isLoading = false;
      })

      // Reset Password
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(resetPassword.rejected, (state) => {
        state.isLoading = false;
      });
  }
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;

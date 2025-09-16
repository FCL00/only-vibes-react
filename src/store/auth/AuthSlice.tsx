import type { Credentials, Status, User, Response } from "@/types";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginUser, registerUser, logoutUser, refreshToken } from "./AuthService";
import type { RootState } from "@/store";
import { toast } from "sonner";

interface State {
  user: User | null;
  status: Status;
  error: unknown;
}

const initialState: State = {
  user: null,
  status: "idle",
  error: null,
};

export const signIn = createAsyncThunk<Response<User>, Credentials, { rejectValue: Response<null> }>(
  "auth/sign-in",
  async (credentials, { rejectWithValue }) => {
    const response = await loginUser(credentials);

    if (!response.success) {
      return rejectWithValue({
        success: false,
        message: response.message,
        data: null,
        errors: response.errors,
      });
    }
    return response;
  }
);

export const signUp = createAsyncThunk<Response<User>, Credentials, { rejectValue: Response<null> }>(
  "auth/sign-up",
  async (credentials, { rejectWithValue }) => {
    const response = await registerUser(credentials);

    if (!response.success) {
      return rejectWithValue({
        success: false,
        message: response.message,
        data: null,
        errors: response.errors,
      });
    }

    return response;
  }
);

export const signOut = createAsyncThunk<Response<null>, void, { rejectValue: Response<null> }>(
  "auth/sign-out",
  async (_, { rejectWithValue }) => {
    const response = await logoutUser();
    if (!response.success) {
      return rejectWithValue(response);
    }
    return response;
  }
);

export const checkAuth = createAsyncThunk<Response<User>, void, { rejectValue: Response<null> }>(
  "auth/refresh-token",
  async (_, { rejectWithValue }) => {

    const response = await refreshToken()
    if(!response.success){
      return rejectWithValue({
        success: false,
        message: response.message,
        data: null,
        errors: response.errors,
      })
    }

    return response;
  }
);

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(signIn.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(signIn.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.user = action.payload.data;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;

        if (action.payload) {
          toast(action.payload.message);
        } else {
          toast("An unexpected error occurred");
        }
      })
      .addCase(signUp.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(signUp.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.user = action.payload.data;
      })
      .addCase(signUp.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;

        if (action.payload) {
          toast(action.payload.message);
        } else {
          toast("An unexpected error occurred");
        }
      })
      .addCase(signOut.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(signOut.fulfilled, (state) => {
        state.status = "fulfilled";
        state.user = null;
        state.error = null;
      })
      .addCase(signOut.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;

        if (action.payload) {
          toast(action.payload.message);
        } else {
          toast("An unexpected error occurred");
        }
      })
      .addCase(checkAuth.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.user = action.payload.data;
        state.error = null;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;

        if (action.payload) {
          toast(action.payload.message);
        } else {
          toast("An unexpected error occurred");
        }
      });
  },
});

export const selectAuth = (state: RootState) => state.auth;
export const selectAuthUser = (state: RootState) => state.auth.user;
export const {} = authSlice.actions;
export default authSlice.reducer;

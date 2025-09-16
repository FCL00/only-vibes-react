import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/auth/AuthSlice";
import postReducer from "@/store/post/PostSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    post: postReducer,
  },
});

export default store;
export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { create } from "@/store/post/PostService";
import type { Response, Post, Status } from "@/types";
import { toast } from "sonner";
import type { RootState } from "@/store";

interface State {
  post: Post[];
  status: Status;
  error: unknown;
}

const initialState: State = {
  post: [],
  status: "idle",
  error: null,
};

export const createPost = createAsyncThunk<Response<Post>, Post, { rejectValue: Response<null> }>(
  "post/create",
  async (post, { rejectWithValue }) => {

    const response = await create(post)
    if(!response.success){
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

export const PostSlice = createSlice({
  name: "post",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    .addCase(createPost.pending, (state) => {
        state.status = "pending"
    })
    .addCase(createPost.fulfilled, (state, action) => {
        state.status = "fulfilled",
        state.post?.push(action.payload.data)
    })
    .addCase(createPost.rejected, (state, action) => {
        state.status = "rejected",
        state.error = action.payload

        if(action.payload){
            toast.error(action.payload.message)
        } else {
          toast("An unexpected error occurred");
        }
    })
  },
});


export const selectPost = (state: RootState) => state.post
export const {} = PostSlice.actions
export default PostSlice.reducer
const {
  getPost,
  delPosts,
  addPost,
  editPosts,
  getComments,
  delComment,
  addComment,
  editComments,
} = require("@/app/thunks/page");
const { createSlice } = require("@reduxjs/toolkit");

const postSlice = createSlice({
  name: "post",
  initialState: {
    post: [],
    comments: [],
    isPending: true,
    isError: false,
  },
  extraReducers: (builder) => {
    builder.addCase(getPost.fulfilled, (state, action) => {
      state.post = action.payload;
      state.isPending = false;
    });
    builder.addCase(getPost.pending, (state) => {
      state.isPending = true;
      state.isError = false;
    });
    builder.addCase(getPost.rejected, (state) => {
      state.isError = true;
      state.isPending = false;
    });

    builder.addCase(delPosts.fulfilled, (state, action) => {
      state.post = state.post.filter((u) => u.id !== action.payload);
    });
    builder.addCase(addPost.fulfilled, (state, action) => {
      console.log(
        "state.post[state.post.length - 1]",
        JSON.stringify(state.post.length)
      );
      const newId = state.post[state.post.length - 1].id + 1;
      const newPost = { ...action.payload, id: newId };
      state.post.push(newPost);
    });
    builder.addCase(editPosts.fulfilled, (state, action) => {
      const index = state.post.findIndex((u) => u.id === action.payload.id);
      state.post[index] = {
        ...state.post[index],
        id: action.payload.id,
        title: action.payload.title,
      };
    });
    builder.addCase(getComments.fulfilled, (state, action) => {
      state.comments = action.payload;
    });
    builder.addCase(delComment.fulfilled, (state, action) => {
      state.comments = state.comments.filter(
        (item) => item.id !== action.payload
      );
    });
    builder.addCase(addComment.fulfilled, (state, action) => {
      const newId = state.comments[0].id - 1;
      state.comments.unshift({
        id: newId,
        body: action.payload.body,
      });
    });
    builder.addCase(editComments.fulfilled, (state, action) => {
      const index = state.comments.findIndex(
        (item) => item.id === action.payload.id
      );
      state.comments[index] = {
        ...state.comments[index],
        ...action.payload,
        id: action.payload.id,
        body: action.payload.body,
      };
    });
  },
});

export const postReducer = postSlice.reducer;

const { getData } = require("@/app/thunks/page");
const { createSlice } = require("@reduxjs/toolkit");

const mainSlice = createSlice({
  name: "main",
  initialState: {
    data: [],
    isPending: true,
    isError: false,
  },
  extraReducers: (builder) => {
    builder.addCase(getData.fulfilled, (state, action) => {
      state.data = action.payload;
      state.isPending = false;
    });
    builder.addCase(getData.pending, (state) => {
      state.isPending = true;
      state.isError = false;
    });
    builder.addCase(getData.rejected, (state) => {
      state.isError = true;
      state.isPending = false;
    });
  },
});
export default mainSlice.reducer;

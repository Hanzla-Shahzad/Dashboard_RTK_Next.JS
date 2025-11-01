import { configureStore } from "@reduxjs/toolkit";
import main from "../slices/mainSlice/page";
import { postReducer } from "../slices/post/page";
export const store = configureStore({
  reducer: {
    main,
    post: postReducer,
  },
});

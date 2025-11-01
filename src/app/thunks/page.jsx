import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const url = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getData = createAsyncThunk("getData", async () => {
  try {
    const res = await url.get("/users");
    console.log("users=======>", res.data);
    return res.data;
  } catch (error) {
    console.log("getData=========>error", error);
  }
});

export const getPost = createAsyncThunk("getPost", async (id) => {
  try {
    const res = await url.get(`/users/${id}/posts`);
    console.log("posts=======>", res.data);
    return res.data;
  } catch (error) {
    console.log("getPosts=========>error", error);
  }
});

export const addPost = createAsyncThunk("addPost", async ({ text, id }) => {
  try {
    // console.log("addPost======>", text, id);
    const newpost = { title: text, body: text, userId: id };
    const res = await url.post(`/posts`, newpost);
    return res.data;
  } catch (error) {
    console.log("addPost=========>error", error);
  }
});

export const delPosts = createAsyncThunk("delData", async (id) => {
  try {
    await url.delete(`/posts/${id}`);
    return id;
  } catch (error) {
    console.log("delData========>error", error);
  }
});

export const editPosts = createAsyncThunk("editPost", async ({ id, title }) => {
  try {
    const res = await url.patch(`/posts/${id}`, { title });
    return res.data;
  } catch (error) {
    console.log("editPost========>error", error);
  }
});

export const getComments = createAsyncThunk("getComments", async ({ id }) => {
  try {
    const res = await url.get(`/posts/${id}/comments`);
    return res.data;
  } catch (error) {
    console.log("getComments=======>error", error);
  }
});

export const delComment = createAsyncThunk("delComment", async ({ id }) => {
  try {
    await url.delete(`/comments/${id}`);
    return id;
  } catch (error) {
    console.log("delComment=======>error", error);
  }
});

export const addComment = createAsyncThunk(
  "addComment",
  async ({ id, body }) => {
    try {
      const newComments = { id: id, body: body };
      const res = await url.post(`/comments`, newComments);
      return res.data;
    } catch (error) {
      console.log("addComment=======>error", error);
    }
  }
);

export const editComments = createAsyncThunk(
  "editComments",
  async ({ id, body }) => {
    try {
      const res = await url.patch(`/comments/${id}`, { body });
      return res.data;
    } catch (error) {
      console.log("editComments=======>error", error);
    }
  }
);

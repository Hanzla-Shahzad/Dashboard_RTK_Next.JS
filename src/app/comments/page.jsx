"use client";
import { useEffect, useState, useTransition } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addComment,
  delComment,
  editComments,
  getComments,
} from "../thunks/page";
import { useSearchParams } from "next/navigation";
import CommentAction from "../commentAction/page";

export default function CommentsPage() {
  const { post, comments } = useSelector((state) => state.post);
  const dispatch = useDispatch();
  const [pending, startTranstion] = useTransition();
  const [inpData, setInpData] = useState("");
  const [editBtn, setEditBtn] = useState(false);
  const [editId, setEditId] = useState(null);

  const search = useSearchParams();
  const id = search.get("id");

  useEffect(() => {
    if (id) {
      dispatch(getComments({ id }));
    }
  }, [dispatch, id]);

  const handleDelete = (commentId) => {
    dispatch(delComment({ id: commentId }));
  };

  const handleForm = (formdata) => {
    if (inpData === "") return;
    if (editBtn) {
      dispatch(editComments({ id: editId, body: inpData }));
      setInpData("");
      setEditBtn(false);
      return;
    }
    startTranstion(async () => {
      const res = await CommentAction(formdata);
      dispatch(addComment({ id: id, body: res.comment }));
      setInpData("");
      console.log("comments", res.comment);
      return res.comment;
    });
  };

  const handleEditComm = (id, body) => {
    setInpData(body);
    setEditId(id);
    setEditBtn(true);
  };
  const posts = post.find((u) => u.id === Number(id));
  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="border-b-1 border-gray-300 w-[95%] mx-auto mb-5 mt-3">
        {posts && <p className="font-bold text-2xl pb-3">{posts.title}</p>}
      </div>
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Comments for Post #{id}
      </h1>

      <form action={handleForm} className="flex items-center gap-3 mb-6">
        <input
          type="text"
          name="comment"
          value={inpData}
          onChange={(e) => setInpData(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 outline-none"
        />
        <button className="px-5 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200">
          {editBtn ? "Edit" : "Add"}
        </button>
      </form>

      <ul className="space-y-4">
        {comments.map((c) => (
          <li
            key={c.id}
            className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition duration-200"
          >
            <div className="flex justify-between items-center mb-2">
              <h1 className="font-semibold text-gray-900">#{c.id}</h1>
              <span className="text-xs text-gray-500">{c.email}</span>
            </div>

            <h2 className="font-semibold text-gray-800">{c.name}</h2>
            <p className="mt-1 text-gray-700 text-sm">{c.body}</p>

            <div className="flex gap-3 mt-4">
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium bg-yellow-500 text-white hover:bg-yellow-600 transition"
                onClick={() => handleEditComm(c.id, c.body)}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(c.id)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

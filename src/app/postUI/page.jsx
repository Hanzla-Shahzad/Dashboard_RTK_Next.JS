"use client";
import { useEffect, useState, useTransition } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPost, delPosts, editPosts, getPost } from "../thunks/page";
import { useSearchParams } from "next/navigation";
import FormAction from "../action-server/page";
import Link from "next/link";

export default function PostUI() {
  const { post, isPending, isError } = useSelector((state) => state.post);
  const { data } = useSelector((state) => state.main);
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [editBtn, setEditBtn] = useState(false);
  const [editId, setEditId] = useState(null);
  const [inp, setInp] = useState("");
  const id = searchParams.get("id");
  useEffect(() => {
    dispatch(getPost(id));
  }, [dispatch, id]);

  const handleForm = (formdata) => {
    if (inp === "") return;
    startTransition(async () => {
      if (editBtn) {
        dispatch(editPosts({ id: editId, title: inp }));
        setInp("");
        setEditBtn(false);
        return;
      }
      const res = await FormAction(formdata);
      console.log(res?.text);
      dispatch(addPost({ text: res.text, id: id }));
      return res?.text;
    });
  };
  const handleDelete = (postId) => {
    dispatch(delPosts(postId));
  };

  const handleEdit = (id, title) => {
    setInp(title);
    setEditId(id);
    setEditBtn(true);
  };

  const user = data.find((item) => item.id === Number(id));

  return (
    <>
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md space-y-6">
        {user && (
          <p className="border-b-1 text-start border-gray-200 w-[90%] pb-2 font-bold text-2xl">
            {user.name}
          </p>
        )}
        <p className="font-semibold text-2xl">Post</p>
        <form action={handleForm} className="flex gap-3">
          <input
            type="text"
            name="text"
            value={inp}
            onChange={(e) => setInp(e.target.value)}
            placeholder="Write something..."
            className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
            {editBtn ? "Edit" : "+"}
          </button>
        </form>

        <ul className="space-y-4">
          {Array.isArray(post) &&
            post.map((post) => (
              <li
                key={post.id}
                className="border rounded-lg p-5 shadow-sm hover:shadow-lg transition bg-gray-50"
              >
                <h1 className="text-xl font-bold text-gray-800">#{post.id}</h1>
                <p className="text-lg font-semibold text-gray-700">
                  {post.title}
                </p>
                <p className="text-gray-600 mt-1">{post.body}</p>

                <div className="flex gap-3 mt-4">
                  <button className="px-4 py-2 text-sm bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
                    <Link href={`/comments?id=${post.id}`}>Comments</Link>
                  </button>
                  <button
                    className="px-4 py-2 text-sm bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                    onClick={() => handleEdit(post.id, post.title)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    onClick={() => handleDelete(post.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </>
  );
}

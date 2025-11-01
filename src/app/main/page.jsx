"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getData } from "../thunks/page";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function Main() {
  const { data, isPending, isError } = useSelector((state) => state.main);
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  useEffect(() => {
    dispatch(getData());
  }, [dispatch]);

  return (
    <div className="p-6">
      {isPending ? (
        // 🔵 Loading UI
        <div className="flex flex-col items-center justify-center h-64">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-blue-500 font-medium">Loading users...</p>
        </div>
      ) : isError ? (
        // 🔴 Error UI
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <p className="text-red-600 text-lg font-semibold">
            Oops! Something went wrong.
          </p>
          <p className="text-gray-500 mt-2">Please try again later.</p>
        </div>
      ) : (
        // ✅ Main Table UI
        <div className="overflow-x-auto rounded-2xl shadow-lg border border-gray-200">
          <table className="min-w-full border-collapse bg-white text-left text-sm text-gray-700">
            <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
              <tr>
                <th className="px-6 py-3 font-semibold uppercase tracking-wide">
                  Username
                </th>
                <th className="px-6 py-3 font-semibold uppercase tracking-wide">
                  Name
                </th>
                <th className="px-6 py-3 font-semibold uppercase tracking-wide">
                  Email
                </th>
                <th className="px-6 py-3 font-semibold uppercase tracking-wide">
                  Phone
                </th>
              </tr>
            </thead>

            <tbody>
              {data.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-200 hover:bg-blue-50 transition-colors"
                >
                  <td className="px-6 py-4 cursor-pointer text-blue-500 hover:underline">
                    <Link href={`/postUI?id=${user.id}`}>{user.username}</Link>
                  </td>
                  <td className="px-6 py-4">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">{user.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

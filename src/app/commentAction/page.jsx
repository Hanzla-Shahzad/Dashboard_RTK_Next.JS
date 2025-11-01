"use server";
export default async function CommentAction(formdata) {
  const comment = await formdata.get("comment");
  return { success: true, comment: comment };
}

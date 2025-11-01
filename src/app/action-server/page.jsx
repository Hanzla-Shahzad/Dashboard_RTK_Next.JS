export default function FormAction(formdata) {
  const text = formdata.get("text");
  return { success: true, text };
}

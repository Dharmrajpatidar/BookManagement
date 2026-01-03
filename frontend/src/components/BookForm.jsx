// Book form component
import { useState,useRef,useEffect } from 'react'

export default function BookForm({ book, onSave }) {
  const [title, setTitle] = useState(book?.title || "");
  const [author, setAuthor] = useState(book?.author || "");

  return (
    <>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <input value={author} onChange={e => setAuthor(e.target.value)} />
      <button onClick={() => onSave({ title, author })}>Save</button>
    </>
  );
}

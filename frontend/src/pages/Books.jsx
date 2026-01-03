// Books page
import axios from "../api/axios";
import BookForm from "../components/BookForm";
import { useState,useRef,useEffect } from 'react'

export default function Books() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);

  const loadBooks = async () => {
    const res = await axios.get("/books");
    setBooks(res.data);
  };

  useEffect(() => { loadBooks(); }, []);

  const saveBook = async (data) => {
    if (editBook) {
      await axios.put(`/books/${editBook.id}`, data);
      setEditBook(null);
    } else {
      await axios.post("/books", data);
    }
    loadBooks();
  };

  return (
    <>
      <BookForm book={editBook} onSave={saveBook} />
      {books.map(b => (
        <div key={b.id}>
          {b.title} - {b.author}
          <button onClick={() => setEditBook(b)}>Edit</button>
          <button onClick={() => axios.delete(`/books/${b.id}`).then(loadBooks)}>Delete</button>
        </div>
      ))}
    </>
  );
}

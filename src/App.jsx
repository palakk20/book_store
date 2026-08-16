import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/books";

function App() {
    const [books, setBooks] = useState([]);
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [editId, setEditId] = useState("");

    const getBooks = async () => {
        const res = await axios.get(API);
        setBooks(res.data);
    };

    useEffect(() => {
        getBooks();
    }, []);

    const saveBook = async (e) => {
        e.preventDefault();

        const book = {
            title,
            author,
            price,
            category
        };

        if (editId) {
            await axios.put(API + "/" + editId, book);
            setEditId("");
        } else {
            await axios.post(API, book);
        }

        setTitle("");
        setAuthor("");
        setPrice("");
        setCategory("");

        getBooks();
    };

    const editBook = (book) => {
        setEditId(book._id);
        setTitle(book.title);
        setAuthor(book.author);
        setPrice(book.price);
        setCategory(book.category);
    };

    const deleteBook = async (id) => {
        await axios.delete(API + "/" + id);
        getBooks();
    };

    return (
        <div>
            <h1>Book Store</h1>

            <form onSubmit={saveBook}>
                <input
                    placeholder="Book Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    placeholder="Author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <input
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <button type="submit">
                    {editId ? "Update Book" : "Add Book"}
                </button>
            </form>

            <h2>Books</h2>

            {books.map((book) => (
                <div key={book._id}>
                    <h3>{book.title}</h3>
                    <p>Author: {book.author}</p>
                    <p>Price: ₹{book.price}</p>
                    <p>Category: {book.category}</p>

                    <button onClick={() => editBook(book)}>
                        Edit
                    </button>

                    <button onClick={() => deleteBook(book._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default App;
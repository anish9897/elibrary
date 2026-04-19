import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author} ${book.subject}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="home-container">
      <div className="library-header">
        <h1>Digital Library</h1>
        <p>Find books by title, author, and subject</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by title, author, subject"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>Search</button>
      </div>

      <div className="books-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div className="book-card" key={book._id}>
              <div className="book-top">
                <div className="book-icon">📘</div>
                <h2>{book.title}</h2>
              </div>

              <div className="book-info">
                <p>
                  <span>Author:</span> {book.author}
                </p>
                <p>
                  <span>Subject:</span> {book.subject}
                </p>
              </div>

              <button
                className="details-btn"
                onClick={() => navigate(`/book/${book._id}`)}
              >
                View Details
              </button>
            </div>
          ))
        ) : (
          <p className="no-books">No books found</p>
        )}
      </div>
    </div>
  );
}

export default Home;
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/books/${id}`)
      .then((res) => res.json())
      .then((data) => setBook(data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!book) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>

      {book.pdf ? (
        <>
          <a
            href={`http://localhost:5000/uploads/${book.pdf}`}
            target="_blank"
            rel="noreferrer"
          >
            Open PDF
          </a>

          <br /><br />

          <iframe
            src={`http://localhost:5000/uploads/${book.pdf}`}
            width="100%"
            height="600px"
            title="PDF Viewer"
          />
        </>
      ) : (
        <p>PDF not available</p>
      )}
    </div>
  );
}

export default BookDetails;
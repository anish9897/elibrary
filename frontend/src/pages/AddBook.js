import React, { useState } from "react";
import "./AddBook.css";

function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [year, setYear] = useState("");
  const [edition, setEdition] = useState("");
  const [pdf, setPdf] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("author", author);
    formData.append("subject", subject);
    formData.append("year", year);
    formData.append("edition", edition);
    formData.append("pdf", pdf);

    try {
      const response = await fetch("http://localhost:5000/api/books", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error uploading book");
      }

      setMessage("Book uploaded successfully");
      setTitle("");
      setAuthor("");
      setSubject("");
      setYear("");
      setEdition("");
      setPdf(null);
    } catch (error) {
      console.log(error);
      setMessage("Error uploading book");
    }
  };

  return (
    <div className="addbook-page">
      <div className="addbook-card">
        <h1>Add New Book</h1>
        <p className="subtitle">Upload your book details and PDF file</p>

        {message && <p className="message">{message}</p>}

        <form className="addbook-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            type="text"
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />

          <input
            type="text"
            placeholder="Edition"
            value={edition}
            onChange={(e) => setEdition(e.target.value)}
          />

          <div className="file-box">
            <label className="file-label">Choose PDF File</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setPdf(e.target.files[0])}
              required
            />
          </div>

          <button type="submit">Upload Book</button>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
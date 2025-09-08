import React, { useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch books from Open Library API
  const fetchBooks = async () => {
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(
          searchTerm
        )}`
      );
      if (!response.ok) throw new Error("Network error");

      const data = await response.json();
      if (data.docs.length === 0) {
        setError("No results found");
      } else {
        setBooks(data.docs);
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-blue-600 mb-6">📚 Book Finder</h1>

      {/* Search Bar */}
      <div className="flex gap-2 w-full max-w-lg mb-6">
        <input
          type="text"
          placeholder="Search for books..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={fetchBooks}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && <p className="text-gray-600">Loading...</p>}

      {/* Error */}
      {error && <p className="text-red-500 font-medium">{error}</p>}

      {/* Book List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {books.map((book, index) => {
          const coverUrl = book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : "https://via.placeholder.com/150";

          return (
            <div
              key={index}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={coverUrl}
                alt={book.title}
                className="w-full h-60 object-cover rounded-lg mb-4"
              />
              <h2 className="text-lg font-semibold">{book.title}</h2>
              <p className="text-gray-600">
                {book.author_name ? book.author_name.join(", ") : "Unknown"}
              </p>
              <p className="text-sm text-gray-500">
                First published: {book.first_publish_year || "N/A"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;

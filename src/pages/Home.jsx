import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Home() {
  const books = useSelector((state) => state.books.books);
  const categories = ["Fiction", "Non-Fiction", "Sci-Fi"];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center my-10">
        <h2 className="text-4xl font-bold mb-4">Welcome to the Online Library</h2>
        <p className="text-gray-600 mb-6">Discover, explore, and add your favorite books 📖</p>
        <Link
          to="/browse"
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-500"
        >
          Browse All Books
        </Link>
      </div>

      <h3 className="text-2xl font-semibold mt-12 mb-6">Categories</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, index) => {
          const categoryBooks = books.filter((b) => b.category === cat);
          return (
            <Link
              key={index}
              to={`/browse?category=${encodeURIComponent(cat)}`}
              className="p-6 border rounded-lg shadow hover:shadow-lg transition duration-300 text-center bg-white"
            >
              <img
                src={`https://placehold.co/300x200?text=${cat}`}
                alt={cat}
                className="w-full h-40 object-cover rounded"
              />
              <h4 className="mt-4 text-lg font-bold">{cat}</h4>
              <p className="text-sm text-gray-500 mb-3">
                {categoryBooks.length} book{categoryBooks.length !== 1 ? "s" : ""}
              </p>
              <div className="flex justify-center gap-2">
                {categoryBooks.slice(0, 3).map((book) => (
                  <img
                    key={book.id}
                    src={book.image || "https://placehold.co/50x70?text=Book"}
                    alt={book.title}
                    className="w-12 h-16 object-cover rounded shadow"
                  />
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

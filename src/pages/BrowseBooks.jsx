import React from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

export default function BrowseBooks() {
  const books = useSelector((state) => state.books.books);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const categoryFilter = params.get("category");

  const filteredBooks = categoryFilter
    ? books.filter((b) => b.category === categoryFilter)
    : books;

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-gray-50">
      {/* Banner Section */}
      <div
        className="h-56 bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: "url('/images/library-banner.jpg')" }}
      >
        <h1 className="text-4xl font-extrabold drop-shadow-lg">
          {categoryFilter ? `${categoryFilter} Books` : "Browse All Books"}
        </h1>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          {categoryFilter && (
            <Link
              to="/browse"
              className="text-indigo-600 hover:underline text-sm"
            >
              Show All
            </Link>
          )}
        </div>

        {filteredBooks.length === 0 ? (
          <p className="text-gray-600 text-lg">
            No books available {categoryFilter && `in ${categoryFilter}`} 😢
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredBooks.map((book) => (
              <Link
                key={book.id}
                to={`/book/${book.id}`}
                className="group block transform hover:-translate-y-1 hover:scale-[1.02] transition duration-300"
              >
                <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl">
                  <div className="relative">
                    <img
                      src={book.image || "/images/placeholder.png"}
                      alt={book.title}
                      className="w-full h-56 object-cover"
                    />
                    <span className="absolute left-3 top-3 bg-indigo-600 text-white text-xs px-2 py-1 rounded">
                      {book.category}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">by {book.author}</p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        {book.rating ? `${book.rating.toFixed(1)} ★` : "N/A"}
                      </div>
                      <button
                        className="text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded hover:bg-indigo-100 hover:scale-105 transition"
                        aria-label={`View ${book.title}`}
                      >
                        View
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

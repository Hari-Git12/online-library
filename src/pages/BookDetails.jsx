// src/pages/BookDetails.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Stars({ rating = 0 }) {
  // rating assumed 0..5 (can be decimal)
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <div className="flex items-center space-x-1">
      {Array.from({ length: full }).map((_, i) => (
        <svg key={`f${i}`} className="w-5 h-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.962a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.377 2.455a1 1 0 00-.364 1.118l1.287 3.962c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.377 2.455c-.784.57-1.84-.197-1.54-1.118l1.287-3.962a1 1 0 00-.364-1.118L2.629 9.39c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.962z" />
        </svg>
      ))}
      {half && (
        <svg className="w-5 h-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path fill="url(#half)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.962a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.377 2.455a1 1 0 00-.364 1.118l1.287 3.962c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.377 2.455c-.784.57-1.84-.197-1.54-1.118l1.287-3.962a1 1 0 00-.364-1.118L2.629 9.39c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.962z" />
        </svg>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <svg key={`e${i}`} className="w-5 h-5 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.962a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.377 2.455a1 1 0 00-.364 1.118l1.287 3.962c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.377 2.455c-.784.57-1.84-.197-1.54-1.118l1.287-3.962a1 1 0 00-.364-1.118L2.629 9.39c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.962z" />
        </svg>
      ))}
    </div>
  );
}

export default function BookDetails() {
  const { id } = useParams();
  const book = useSelector((state) =>
    state.books.books.find((b) => String(b.id) === String(id))
  );

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-lg">Book not found.</p>
          <Link to="/browse" className="text-indigo-600 hover:underline mt-4 inline-block">Back to Browse</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={book.image || "https://placehold.co/400x600?text=Book+Cover"}
              alt={book.title}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="md:w-2/3 p-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">{book.title}</h1>
                <p className="text-gray-600 mt-1">by <span className="font-medium">{book.author}</span></p>
                <p className="mt-2 text-sm text-gray-500">Category: <span className="text-indigo-600 font-semibold">{book.category}</span></p>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center px-3 py-1 bg-gray-100 rounded">
                  <Stars rating={book.rating || 0} />
                  <span className="ml-2 text-sm text-gray-600">{book.rating ? book.rating.toFixed(1) : "N/A"}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 text-gray-800 leading-relaxed">
              <p>{book.description || "No description provided for this book."}</p>
            </div>

            <div className="mt-6 flex items-center space-x-3">
              <Link
                to="/browse"
                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-500"
              >
                ← Back to Browse
              </Link>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-block border border-gray-300 px-4 py-2 rounded hover:bg-gray-50"
              >
                Scroll to top
              </button>

              {/* optional: link to external buy/read */}
              {book.infoLink && (
                <a
                  href={book.infoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto text-indigo-600 hover:underline"
                >
                  More info
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">📚 Online Library</h1>
        <div className="space-x-6">
          <Link to="/" className="hover:text-yellow-300">Home</Link>
          <Link to="/browse" className="hover:text-yellow-300">Browse Books</Link>
          <Link to="/add" className="hover:text-yellow-300">Add Book</Link>
        </div>
      </div>
    </nav>
  );
}

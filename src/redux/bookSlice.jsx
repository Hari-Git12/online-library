import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  books: [
    {
      id: 1,
      title: "The Power of Habit",
      author: "Charles Duhigg",
      category: "Non-Fiction",
      description: "Why we do what we do in life and business.",
      rating: 4.5,
      image: "/images/book1.jpg"  // <-- here
    },
    {
      id: 2,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      category: "Fiction",
      description: "A hobbit's unexpected adventure in Middle-earth.",
      rating: 4.8,
      image: "/images/book2.jpg"  // <-- here
    },
    {
      id: 3,
      title: "Dune",
      author: "Frank Herbert",
      category: "Sci-Fi",
      description: "Epic science fiction story on the desert planet Arrakis.",
      rating: 4.7,
      image: "/images/book3.jpg"  // <-- here
    }
  ]
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook(state, action) {
      state.books.push({ id: Date.now(), ...action.payload });
    }
  }
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;

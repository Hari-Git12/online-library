import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addBook } from '../redux/bookSlice'
import { useNavigate } from 'react-router-dom'

export default function AddBook() {
  const [form, setForm] = useState({ title: "", author: "", category: "", description: "", rating: "" })
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    if (Object.values(form).some(f => f === "")) {
      alert("Please fill all fields")
      return
    }
    dispatch(addBook(form))
    navigate(`/books/${form.category}`)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" onChange={handleChange} /><br/>
      <input name="author" placeholder="Author" onChange={handleChange} /><br/>
      <input name="category" placeholder="Category" onChange={handleChange} /><br/>
      <textarea name="description" placeholder="Description" onChange={handleChange} /><br/>
      <input name="rating" placeholder="Rating" type="number" step="0.1" onChange={handleChange} /><br/>
      <button type="submit">Add Book</button>
    </form>
  )
}

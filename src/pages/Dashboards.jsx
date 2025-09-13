import React, { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useParams } from 'react-router-dom'
import Navbar from './Navbar'
import { baseUrl } from '../api'
import axios from 'axios'

const Dashboard = () => {
  const navigate = useNavigate()

  // ====== COMMON STATES ======
  const [books, setBooks] = useState([])
  const [form, setForm] = useState({
    bookTitle: "",
    bookAuthor: "",
    bookDescription: "",
    bookPrice: "",
    bookPage: "",
    bookReview: ""
  })

  // ====== FETCH BOOKS ======
  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await axios.get(`${baseUrl}/books`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const booksData = Array.isArray(response.data) ? response.data : response.data.data
      setBooks(booksData || [])
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  // ====== HANDLE FORM ======
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const resetForm = () => {
    setForm({
      bookTitle: "",
      bookAuthor: "",
      bookDescription: "",
      bookPrice: "",
      bookPage: "",
      bookReview: ""
    })
  }

  // ====== ADD BOOK ======
  const handleAddBook = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem("token")
      await axios.post(`${baseUrl}/books`, form, {
        headers: { Authorization: `Bearer ${token}` }
      })
      alert("Book added successfully!")
      resetForm()
      navigate('/dashboard/allbooks')
      fetchBooks()
    } catch (err) {
      console.error(err)
    }
  }

  // ====== UPDATE BOOK ======
  const { id } = useParams() || {}
  const handleUpdateBook = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem("token")
      await axios.put(`${baseUrl}/books/${id}`, form, {
        headers: { Authorization: `Bearer ${token}` }
      })
      alert("Book updated successfully!")
      resetForm()
      navigate('/dashboard/allbooks')
      fetchBooks()
    } catch (err) {
      console.error(err)
    }
  }

  // ====== DELETE BOOK ======
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token")
      await axios.delete(`${baseUrl}/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setBooks(books.filter(book => book._id !== id))
      alert("Book deleted successfully!")
    } catch (err) {
      console.error(err)
    }
  }

  // ====== FORMS ======
  const renderForm = (isEdit = false) => (
    <div className='flex justify-center items-center mt-10'>
      <div className='w-full max-w-lg bg-amber-100 rounded-2xl shadow-lg p-8'>
        <h3 className='text-2xl font-bold text-gray-700 mb-6 text-center'>
          {isEdit ? "Edit a Book" : "Add a new Book"}
        </h3>
        <form onSubmit={isEdit ? handleUpdateBook : handleAddBook} className='space-y-5'>
          <div>
            <label className='block text-gray-600 font-medium mb-1'>Book Title</label>
            <input onChange={handleChange} className='w-full border rounded-lg px-4 py-2' type="text" name='bookTitle' value={form.bookTitle} />
          </div>
          <div>
            <label className='block text-gray-600 font-medium mb-1'>Book Author</label>
            <input onChange={handleChange} className='w-full border rounded-lg px-4 py-2' type="text" name='bookAuthor' value={form.bookAuthor} />
          </div>
          <div>
            <label className='block text-gray-600 font-medium mb-1'>Book Price</label>
            <input onChange={handleChange} className='w-full border rounded-lg px-4 py-2' type="number" name='bookPrice' value={form.bookPrice} />
          </div>
          <div>
            <label className='block text-gray-600 font-medium mb-1'>Book Page</label>
            <input onChange={handleChange} className='w-full border rounded-lg px-4 py-2' type="text" name='bookPage' value={form.bookPage} />
          </div>
          <div>
            <label className='block text-gray-600 font-medium mb-1'>Book Description</label>
            <textarea onChange={handleChange} className='w-full border rounded-lg px-4 py-2' name="bookDescription" value={form.bookDescription}></textarea>
          </div>
          <div>
            <label className='block text-gray-600 font-medium mb-1'>Book Review</label>
            <textarea onChange={handleChange} className='w-full border rounded-lg px-4 py-2' name="bookReview" value={form.bookReview}></textarea>
          </div>
          <button type='submit' className='w-full bg-amber-700 px-4 py-2 rounded-lg font-semibold cursor-pointer text-white'>
            {isEdit ? "Update Book" : "Add Book"}
          </button>
        </form>
      </div>
    </div>
  )

  // ====== ALL BOOKS ======
  const renderAllBooks = () => (
    <div className='container mx-auto p-4'>
      <h2 className='text-3xl font-bold text-center mb-6'>All Books</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {books.map(book => (
          <div key={book._id} className='bg-amber-100 p-6 rounded-lg shadow-lg'>
            <h3 className='text-xl font-semibold mb-2'>{book.bookTitle}</h3>
            <p><strong>Author:</strong> {book.bookAuthor}</p>
            <p><strong>Price:</strong> {book.bookPrice}</p>
            <p><strong>Description:</strong> {book.bookDescription}</p>
            <div className='mt-4 flex gap-2'>
              <button onClick={() => { setForm(book); navigate(`/dashboard/edit/${book._id}`) }} className='bg-blue-500 text-white px-4 py-2 rounded'>Edit</button>
              <button onClick={() => handleDelete(book._id)} className='bg-red-500 text-white px-4 py-2 rounded'>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div>
      <Navbar />
      <div className='flex justify-center p-4 space-x-4'>
        <button onClick={() => { resetForm(); navigate('/dashboard/addbook') }} className='bg-amber-500 text-white px-4 py-2 rounded'>Add New Book</button>
        <button onClick={() => navigate('/dashboard/allbooks')} className='bg-amber-700 text-white px-4 py-2 rounded'>All Books</button>
      </div>

      {/* Sub Routes */}
      <Routes>
        <Route index element={renderAllBooks()} /> 
        <Route path='allbooks' element={renderAllBooks()} />
        <Route path='addbook' element={renderForm(false)} />
        <Route path='edit/:id' element={renderForm(true)} />
      </Routes>
    </div>
  )
}

export default Dashboard

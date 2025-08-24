// src/pages/AddCreator.jsx - FIXED VERSION
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const AddCreator = () => {
  const navigate = useNavigate()
  const [creator, setCreator] = useState({
    name: '',
    url: '',
    description: '',
    imageurl: ''
  })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    
    try {
      // Create the data object with exact column names from your database
      const creatorData = {
        name: creator.name.trim(),
        url: creator.url.trim(),
        description: creator.description.trim(),
        imageurl: creator.imageurl.trim() || null
      }

      console.log('Sending data:', creatorData) // Debug log
      
      const { data, error } = await supabase
        .from('creators')
        .insert([creatorData])
        .select()
      
      if (error) {
        console.error('Supabase error:', error)
        throw error
      }
      
      console.log('Creator added successfully:', data)
      navigate('/')
    } catch (error) {
      console.error('Error adding creator:', error)
      alert(`Error adding creator: ${error.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setCreator(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Home</Link>
      
      <div className="form-container">
        <h2>Add New Creator</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={creator.name}
              onChange={handleChange}
              placeholder="Creator name..."
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="url">URL *</label>
            <input
              type="url"
              id="url"
              name="url"
              value={creator.url}
              onChange={handleChange}
              placeholder="https://..."
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={creator.description}
              onChange={handleChange}
              placeholder="Tell us about this creator..."
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="imageurl">Image URL (optional)</label>
            <input
              type="url"
              id="imageurl"
              name="imageurl"
              value={creator.imageurl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>
          
          <div className="form-actions">
            <Link to="/" className="btn btn-secondary">
              Cancel
            </Link>
            <button 
              type="submit" 
              className="btn"
              disabled={submitting}
            >
              {submitting ? 'Adding...' : 'Add Creator'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddCreator
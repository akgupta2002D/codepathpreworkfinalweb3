import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const EditCreator = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [creator, setCreator] = useState({
    name: '',
    url: '',
    description: '',
    imageurl: ''
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const fetchCreator = async () => {
    try {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) throw error
      setCreator(data)
    } catch (error) {
      console.error('Error fetching creator:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    
    try {
      const { error } = await supabase
        .from('creators')
        .update({
          name: creator.name,
          url: creator.url,
          description: creator.description,
          imageurl: creator.imageurl || null
        })
        .eq('id', id)
      
      if (error) throw error
      navigate(`/creator/${id}`)
    } catch (error) {
      console.error('Error updating creator:', error)
      alert('Error updating creator. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this creator?')) {
      try {
        const { error } = await supabase
          .from('creators')
          .delete()
          .eq('id', id)
        
        if (error) throw error
        navigate('/')
      } catch (error) {
        console.error('Error deleting creator:', error)
      }
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setCreator(prev => ({ ...prev, [name]: value }))
  }

  useEffect(() => {
    fetchCreator()
  }, [id])

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading creator...</div>
      </div>
    )
  }

  return (
    <div className="container">
      <Link to={`/creator/${id}`} className="back-link">← Back to Creator</Link>
      
      <div className="form-container">
        <h2>Edit Creator</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={creator.name}
              onChange={handleChange}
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
              placeholder="https://..."
            />
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-danger" 
              onClick={handleDelete}
              disabled={submitting}
            >
              Delete
            </button>
            <button 
              type="submit" 
              className="btn"
              disabled={submitting}
            >
              {submitting ? 'Updating...' : 'Update Creator'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditCreator
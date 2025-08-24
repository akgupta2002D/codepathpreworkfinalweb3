import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { supabase } from '../client'

const ViewCreator = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [creator, setCreator] = useState(null)
  const [loading, setLoading] = useState(true)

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

  if (!creator) {
    return (
      <div className="container">
        <div className="error">Creator not found</div>
        <Link to="/" className="back-link">← Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Home</Link>
      
      <div className="creator-detail">
        {creator.imageurl && (
          <img 
            src={creator.imageurl} 
            alt={creator.name}
            className="creator-detail-image"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        )}
        
        <h2>{creator.name}</h2>
        <p className="creator-detail-description">{creator.description}</p>
        
        <a 
          href={creator.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="creator-detail-url"
        >
          Visit Channel →
        </a>
        
        <div className="detail-actions">
          <Link to={`/edit/${creator.id}`} className="btn">
            Edit Creator
          </Link>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete Creator
          </button>
        </div>
      </div>
    </div>
  )
}

export default ViewCreator
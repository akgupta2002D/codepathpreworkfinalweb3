import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { supabase } from '../client'

const ShowCreators = () => {
  const [creators, setCreators] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchCreators = async () => {
    try {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      setCreators(data || [])
    } catch (error) {
      console.error('Error fetching creators:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCreators()
  }, [])

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading creators...</div>
      </div>
    )
  }

  return (
    <div className="container">
      <header>
        <h1>Creatorverse</h1>
        <p className="subtitle">Discover amazing content creators</p>
        <Link to="/add" className="btn" style={{ marginTop: '1rem' }}>
          Add Creator
        </Link>
      </header>

      {creators.length === 0 ? (
        <div className="empty-state">
          <h2>No creators yet</h2>
          <p>Be the first to add a content creator to the Creatorverse!</p>
          <Link to="/add" className="btn" style={{ marginTop: '1rem' }}>
            Add Your First Creator
          </Link>
        </div>
      ) : (
        <div className="creators-grid">
          {creators.map((creator) => (
            <Card key={creator.id} creator={creator} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ShowCreators
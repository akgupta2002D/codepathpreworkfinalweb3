import { useNavigate } from 'react-router-dom'

const Card = ({ creator }) => {
  const navigate = useNavigate()

  const handleCardClick = () => {
    navigate(`/creator/${creator.id}`)
  }

  const handleEditClick = (e) => {
    e.stopPropagation()
    navigate(`/edit/${creator.id}`)
  }

  return (
    <div className="creator-card" onClick={handleCardClick}>
      {creator.imageurl && (
        <img 
          src={creator.imageurl} 
          alt={creator.name}
          className="creator-image"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
      )}
      <h3 className="creator-name">{creator.name}</h3>
      <p className="creator-description">{creator.description}</p>
      <a 
        href={creator.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="creator-url"
        onClick={(e) => e.stopPropagation()}
      >
        Visit Channel →
      </a>
      <div className="card-actions">
        <button className="btn btn-secondary" onClick={handleEditClick}>
          Edit
        </button>
      </div>
    </div>
  )
}

export default Card
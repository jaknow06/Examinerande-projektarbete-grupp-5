import { Link } from 'react-router-dom'
import Card from '../components/Card'

function MinSamling({ favorites = [] }) {
  return (
    <section>
      <h1>Min samling</h1>
      {favorites.length === 0 ? (
        <p>
          Du har inga favoriter än. <Link to='/'>Gå till översikten</Link>
        </p>
      ) : (
        <div className='card-grid'>
          {favorites.map((favorite) => (
            <Card
              key={favorite.id}
              id={favorite.id}
              name={favorite.name}
              image={favorite.image}
              rating={favorite.rating}
              status={favorite.status}
              genres={favorite.genres}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default MinSamling
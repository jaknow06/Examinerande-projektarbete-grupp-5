import { Link } from 'react-router-dom'

function MinSamling({ favorites = [] }) {
  return (
    <section>
      <h1>Min samling</h1>
      {favorites.length === 0 && (
        <p>
          Du har inga favoriter än. <Link to='/'>Gå till översikten</Link>
        </p>
      )}
    </section>
  )
}

export default MinSamling
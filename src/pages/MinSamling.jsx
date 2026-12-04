import Card from '../components/Card';

function MinSamling({ favorites }) {
  return (
    <section>
      <h1>Min samling</h1>
      <div>
        {favorites.map((favorite) => (
          <Card
            key={favorite.id}
            id={favorite.id}
            name={favorite.name}
            image={favorite.image}
            rating={favorite.rating}
            status={favorite.status}
            genre={favorite.genre}
          />
        ))}
      </div>
    </section>
  );
}

export default MinSamling;
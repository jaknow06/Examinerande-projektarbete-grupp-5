import { useEffect, useState } from "react";
import Card from "../components/Card";

export default function Home() {
    const [shows, setShows] = useState([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch("https://api.tvmaze.com/shows")
            .then((res) => (res.ok ? res.json() : Promise.reject()))
            .then((data) => setShows(data.slice(0, 50)))
            .catch(() => setError(true));
    }, []);

    if (error) return <p>Serierna kunde inte hämtas från API:et.</p>;
    if (shows.length === 0) return <p>Laddar...</p>;

    return (
        <div className="card-grid">
            {shows.map((show) => (
                <Card
                    key={show.id}
                    id={show.id}
                    name={show.name}
                    image={show.image?.medium}
                    rating={show.rating.average}
                    status={show.status}
                    genres={show.genres}
                />
            ))}
        </div>
    );
}
import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom"
import styles from "./Show.module.css";

import { FavoritesContext } from "../context/FavoritesContext";

export default function Show() {
    const { id } = useParams();
    const [showData, setShowData] = useState()
    const { favorites, updateFavorite } = useContext(FavoritesContext)    

    useEffect(() => {
        fetch(`https://api.tvmaze.com/shows/${id}`)
            .then(res => res.json())
            .then(data => setShowData(data))
    }, [id]);
   
    if (id == null) {
        return (
            <>
                <p>no id given</p>
            </>
        )
    } else if (showData == undefined) {
        return (
            <>
                <p>no show found</p>
            </>
        )
    }else {
        const isFavorite = favorites.some((item) => Number(item.id) === Number(showData.id))

        return(
            <section className={styles.container}>
                <h1 className={styles.title}>{showData.name}</h1>
                <img className={styles.img} src={showData.image.medium} alt={`${showData.name}s bild`} />
                <section className={styles.summary} dangerouslySetInnerHTML={{ __html: showData.summary }} />
                <section className={styles.info}>
                    <p className={styles.status}><b>Status:</b> {showData.status}</p>
                    <p className={styles.rating}><b>Rating:</b> {showData.rating.average} / 10</p>    
                    <p className={styles.aired}><b>Aired:</b> {showData.premiered} - {showData.ended ?? "Stil Airing"}</p>
                    <p className={styles.length}><b>Episode length:</b> {showData.runtime} minutes</p>
                    <p className={styles.language}><b>Language:</b> {showData.language}</p>
                    <p className={styles.network}><b>Aired on:</b> {showData.network.name}</p>
                
                </section>
                <div className={styles.genreContianer}>
                    <h3 className={styles.genreHeader}>Genres</h3>
                    <ul className={styles.genreList}>
                        {showData.genres.map((genre, i ) => (
                            <li className={styles.Showgenres} key={i}>{genre}</li>
                        ))}
                    </ul>
                </div>
                <p className={styles.official}><b>Link to official site:</b> <a href={showData.officialSite} target="_blank">{showData.officialSite ?? "No link was found"}</a></p>
            
                <button
                    className={styles.favorite}
                    onClick={() =>
                        updateFavorite({
                            id: showData.id,
                            name: showData.name,
                            image: showData.image?.medium ?? null,
                            rating: showData.rating?.average ?? null,
                            status: showData.status ?? null,
                            genres: showData.genres ?? [],
                        })
                    }
                >
                    {isFavorite ? "Remove favorite" : "Add Favorite"}
                </button>
                
            </section>
        )   
    }
        
}
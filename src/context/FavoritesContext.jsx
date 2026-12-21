import { createContext, useEffect, useState } from "react";

export const FavoritesContext = createContext(null)

function loadFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem("Favorites"));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return []
    }
}

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState(loadFavorites)

    useEffect(() => {
        localStorage.setItem("Favorites", JSON.stringify(favorites))
    }, [favorites])

    function updateFavorite(show) {
        //id cleared
        const idc = Number(show?.id)
        if (Number.isNaN(idc)) return

        const favoriteShow ={
            id: idc,
            name: show.name ?? "Unknown",
            image: show.image ?? null,
            rating: show.rating ?? null,                            
            status: show.status ?? null,
            genres: show.genres ?? [],            
        }

        setFavorites((oldFave) => {
            if(oldFave.some((item) => Number(item.id) === idc)) {
                return oldFave.filter((item) => Number(item.id) !== idc)
            }else {
                return [...oldFave, favoriteShow]
            }
        })
    }

    return (
        <FavoritesContext.Provider value={{ favorites, updateFavorite}}>
            {children}
        </FavoritesContext.Provider>
    )

}
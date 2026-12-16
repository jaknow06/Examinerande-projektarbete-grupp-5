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

    function updateFavorite(id) {
        //id cleared
        const idc = Number(id)
        if (Number.isNan(idc)) return
        setFavorites((oldFave) => {
            if(oldFave.includes(idc)) {
                return oldFave.filter((oldFave) => oldFave !== idc)
            }else {
                return [...oldFave, idc]
            }
        })
    }

    return (
        <FavoritesContext.Provider value={{ favorites, updateFavorite}}>
            {children}
        </FavoritesContext.Provider>
    )

}
import React, { useContext, useEffect, useState } from "react";
import FavoritesContext from "../context/FavoritesContext";

export default function ToggleFavorite({ game }) {
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);
  const [isFavorite, setIsFavorite] = useState(false);

  // Verifica se il gioco è già nei favoriti
  useEffect(() => {
    if (favorites && game) {
      const found = favorites.some(fav => fav.game_id === game.id);
      setIsFavorite(found);
    }
  }, [favorites, game]);

  const toggleFavorite = async () => {
    if (isFavorite) {
      await removeFavorite(game.id);
    } else {
      await addFavorite(game);
    }
    // Lo stato si aggiornerà automaticamente via context + realtime
  };

  return (
    <button
      onClick={toggleFavorite}
      aria-label={isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
      className={`p-2 rounded-full transition-colors duration-300 ${isFavorite ? "bg-yellow-400 text-gray-900" : "bg-gray-700 text-white hover:bg-yellow-500"
        }`}
      title={isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
    >
      {isFavorite ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 
          7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 
          22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3 9.24 3 10.91 3.81 12 5.09 13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21z" />
        </svg>
      )}
    </button>
  );
}
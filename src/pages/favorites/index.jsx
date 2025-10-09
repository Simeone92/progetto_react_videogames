import { Link } from "react-router-dom";
import { useContext } from "react";
import FavoritesContext from "../../context/FavoritesContext";

export default function FavoritesPage() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="px-4 py-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <Link
          to="/GameCatalog"
          className="btn btn-outline btn-primary"
        >
          ← Torna al catalogo
        </Link>
      </div>

      <h2 className="text-3xl font-bold text-center text-dark mb-10">
        🎮 I tuoi giochi preferiti
      </h2>

      {favorites.length === 0 ? (
        <p className="text-center text-lg text-gray-300">
          Non hai ancora aggiunto giochi ai preferiti.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((game) => (
            <Link
              key={game.game_id}
              to={`/games/${encodeURIComponent(game.game_name)}/${game.game_id}`}
              className="card bg-sky-500 shadow-xl hover:shadow-2xl transition duration-300 cursor-pointer"
            >
              <figure>
                <img
                  src={game.game_image}
                  alt={game.game_name}
                  className="object-cover w-full h-48"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-dark">{game.game_name}</h2>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
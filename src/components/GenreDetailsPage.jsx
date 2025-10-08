import React from 'react';
import { Link, useParams, useNavigate } from "react-router-dom"; 
import useFetch from '../hooks/useFetch';

const RAWG_API_KEY = '9725505ebbd548c3b390be11060050e5';
const API_URL = 'https://api.rawg.io/api';

const RouterLink = ({ to, className, children }) => (
  <Link to={to} className={className}>
    {children}
  </Link>
);
const BackButton = ({ className }) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className={className}
    >
      Torna Indietro
    </button>
  );
};


const LoadImage = ({ image, title, className = "" }) => (
  <img
    src={image || 'https://placehold.co/400x300/1f2937/ffffff?text=No+Image'}
    alt={title}
    className={`w-full object-cover ${className}`}
    loading="lazy"
    style={{ height: '100%' }}
  />
);
function CardGame({ game }) {
  const {
    background_image: image,
    name,
    released,
    slug,
    id,
    rating,
    genres
  } = game;

  const displayRating = rating ? rating.toFixed(2) : 'N/A';
  const detailPath = `/games/${slug}/${id}`;

  return (
    <article
      key={id}
      className="card card-compact sm:card-side bg-gray-800 shadow-xl border border-gray-700 
                 transition-all duration-300 overflow-hidden text-white w-full 
                 transform hover:scale-[1.01] hover:shadow-indigo-500/50"
    >
      <figure className="sm:w-48 w-full h-48 sm:h-auto overflow-hidden relative flex-shrink-0">
        <LoadImage
          image={image}
          title={name}
          className="transition duration-500 ease-in-out hover:scale-110"
        />
        <div className="absolute top-3 right-3">
          <div className="badge badge-lg bg-yellow-500 text-gray-900 font-extrabold shadow-lg">
            ⭐ {displayRating}
          </div>
        </div>
      </figure>
      <div className="card-body p-4 flex flex-col justify-between">
        <h2 className="card-title text-xl font-black text-indigo-400 leading-tight truncate">
          {name}
        </h2>
        <div className="space-y-2 mb-3">

          <p className="text-xs text-gray-400">
            <span className="font-semibold text-white">Rilascio:</span>
            <span className="ml-1 text-gray-400">{released}</span>
          </p>

          <div className="flex flex-wrap gap-1 items-center">
            <span className="font-semibold text-sm text-white flex-shrink-0">Generi:</span>
            {genres && genres.slice(0, 3).map((genre) => (
              <span key={genre.id} className="badge badge-xs badge-primary badge-outline text-indigo-400 border-indigo-400">
                {genre.name}
              </span>
            ))}
          </div>

        </div>
        <div className="card-actions justify-end mt-auto">
          <RouterLink
            className="btn btn-primary btn-sm text-white font-bold 
                         transition duration-300 transform hover:brightness-110 active:scale-[0.98]"
            to={detailPath}
          >
            Vedi Dettagli
          </RouterLink>
        </div>
      </div>
    </article>
  );
}
export default function GenreDetails() {

  const { slug } = useParams();
  const genreDetailUrl = `${API_URL}/genres/${slug}?key=${RAWG_API_KEY}`;
  const { data: genreData, loading: genreLoading, error: genreError } = useFetch(genreDetailUrl);
  const gamesListUrl = `${API_URL}/games?key=${RAWG_API_KEY}&genres=${slug}&page_size=40&ordering=-added,-rating&exclude_no_images=true&exclude_no_ratings=true`;
  const { data: gamesData, loading: gamesLoading, error: gamesError } = useFetch(gamesListUrl);

  const backgroundClass = "min-h-screen bg-sky-400 p-8 pt-20";

  if (genreLoading || gamesLoading) {
    return (
      <div className={backgroundClass}>
        <p className="text-center text-indigo-400 text-2xl mt-10">Caricamento in corso...</p>
      </div>
    );
  }

  if (genreError || gamesError || !genreData) {
    const errorMessage = genreError || gamesError;
    return (
      <div className={backgroundClass}>
        <p className="text-center text-red-500 text-2xl mt-10">
          Errore nel caricamento: {errorMessage ? errorMessage.message : 'Dati non trovati.'}
        </p>
      </div>
    );
  }
  const { name, image_background } = genreData;
  const rawGameList = gamesData?.results || [];

  const gameList = rawGameList.filter(game => {
    const currentSlug = slug;

    return game.genres.some(genre => genre.slug === currentSlug);
  });
  return (
    <div className={backgroundClass}>
      <div className="max-w-7xl mx-auto rounded-xl shadow-2xl overflow-hidden mb-12">
        <div
          className="relative h-64 md:h-80 rounded-xl overflow-hidden flex items-center justify-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${image_background})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute top-4 left-4 z-10 flex space-x-3"> 
            <BackButton
              className="btn btn-md btn-outline btn-secondary text-white border-2 border-gray-800 hover:bg-red-500 hover:text-white font-bold"
            />
            <RouterLink
              to="/"
              className="btn btn-md btn-outline btn-secondary text-white border-2 border-gray-800 hover:bg-red-500 hover:text-white font-bold"
            >
              Home Catalogo
            </RouterLink>
          </div>

          <div className="p-6">
            <h1 className="text-6xl font-black text-white text-center tracking-wide drop-shadow-lg">
              GENERE: {name.toUpperCase()}
            </h1>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-white mb-6 text-left border-b border-indigo-500 pb-2">
          Lista Giochi: {name} (Filtrati e Ordinati per Popolarità)
        </h2>

        {gameList.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {gameList.map((game) => (
              <CardGame key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 text-lg">
            Nessun gioco strettamente appartenente a questo genere trovato con i filtri attuali.
          </p>
        )}
      </div>

    </div>
  );
}
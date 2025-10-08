import React from 'react';
import { Link } from "react-router-dom";
import Fetch from '../hooks/useFetch';

// Helper component RouterLink
const RouterLink = ({ to, className, children }) => (
  <Link to={to} className={className}>
    {children}
  </Link>
);

// Helper component LoadImage
const LoadImage = ({ image, title, className = "" }) => (
  <img
    src={image || 'https://placehold.co/400x300/1f2937/ffffff?text=No+Image'}
    alt={title}
    className={`w-full object-cover ${className}`}
    loading="lazy"
    style={{ height: '100%' }}
  />
);


// Componente CardGame (con altezza fissa e colori aggiornati)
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

  const genresList = genres ? genres.map((genre) => genre.name).join(", ") : 'N/A';

  return (
    <article
      key={id}
      className="card flex flex-col md:flex-row bg-gray-800 backdrop-blur-sm shadow-xl transition-shadow duration-500 overflow-hidden rounded-xl w-full text-white md:h-64"
    >
      <figure className="md:w-1/3 w-full h-48 md:h-full overflow-hidden">
        <LoadImage
          image={image}
          title={name}
          className="transition duration-300 ease-in-out hover:scale-105"
        />
      </figure>

      <div className="card-body p-5 md:w-2/3 w-full flex flex-col justify-between md:h-full">

        <div className="flex justify-between items-start mb-3">
          {/* Titolo lasciato a indigo-400 */}
          <h2 className="card-title text-2xl font-extrabold leading-tight text-indigo-400 mr-4">
            {name}
          </h2>
          <div className="badge badge-lg badge-accent bg-yellow-500 text-gray-900 font-extrabold flex-shrink-0 p-3">
            🕹️ {rating.toLocaleString()}
          </div>
        </div>

        <div className="space-y-1 mb-4">
          <p className="text-sm text-gray-300">
            {/* Testo etichetta bianco */}
            <span className="font-semibold text-white">Tipo:</span>
            {/* Testo valore grigio chiaro */}
            <span className="ml-1 text-gray-300" title={genresList}>Genere Principale</span>
          </p>
          <p className="text-sm text-gray-300">
            {/* Testo etichetta bianco */}
            <span className="font-semibold text-white">Dettagli:</span>
            {/* Testo valore grigio chiaro */}
            <span className="ml-1 text-gray-300">Dati API: {released}</span>
          </p>
        </div>

        <div className="card-actions justify-end mt-auto">
          <RouterLink
            className="btn btn-primary text-white font-bold bg-indigo-600 hover:bg-indigo-700 border-none transition duration-300"
            to={`/demo/${slug}`}
          >
            Vedi Genere
          </RouterLink>
        </div>
      </div>
    </article>
  );
}


export default function GameCatalog() {

  const genreUrl = 'https://api.rawg.io/api/genres?key=9725505ebbd548c3b390be11060050e5';

  const { data: genresData, loading: genresLoading, error: genresError } = Fetch(genreUrl);

  const allGenres = genresData?.results || [];

  // Mappatura dei generi per adattarli al componente CardGame
  const genresAsGames = allGenres.map(genre => ({
    id: genre.id,
    name: genre.name,
    slug: genre.slug,
    background_image: genre.image_background,
    rating: genre.games_count, // Conteggio giochi mappato al campo 'rating'
    released: 'Generato da API',
    genres: [],
  }));


  return (
    <div className="min-h-screen bg-sky-400 p-8 pt-20">
      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-6">
          {/* BOTTONE TORNA ALLA HOME: Migliorato lo stile per risaltare */}
          <RouterLink
            to="/"
            className="btn btn-sm btn-outline text-indigo-600 border-indigo-600 hover:bg-indigo-600 hover:text-white font-bold transition duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            Home Catalogo
          </RouterLink>

          <h1 className="text-4xl font-extrabold text-gray-900 text-center">Catalogo Generi</h1>
          {/* Div vuoto per bilanciare il bottone sul lato opposto (opzionale, ma aiuta il layout se l'h1 è centrato) */}
          <div className="w-[100px] h-0"></div>
        </div>

        <div className="space-y-6">

          {genresLoading && <p className="text-center text-gray-700 text-lg">Caricamento generi...</p>}
          {genresError && <p className="text-center text-red-700 text-lg">Errore nel caricamento dei dati API.</p>}

          {!genresLoading && !genresError && genresAsGames.length > 0 && (
            genresAsGames.map((game) => (
              <CardGame key={game.id} game={game} />
            ))
          )}

          {!genresLoading && !genresError && genresAsGames.length === 0 && (
            <p className="text-center text-gray-700">Nessun genere trovato dall'API.</p>
          )}
        </div>
      </div>
    </div>
  );
}

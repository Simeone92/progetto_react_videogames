import React from 'react';
import { useSearchParams, Link, useNavigate } from "react-router-dom"; 
import useFetch from '../../hooks/useFetch';
import CardGame from '../../components/CardGame';

const RAWG_API_KEY = '9725505ebbd548c3b390be11060050e5';
const API_URL = 'https://api.rawg.io/api';
const RouterLink = ({ to, className, children }) => (
  <Link to={to} className={className}>
    {children}
  </Link>
);
const BackButton = ({ className, children }) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(-1)}
      className={className}
    >
      {children}
    </button>
  );
};


export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('query');

  const searchUrl = searchQuery
    ? `${API_URL}/games?key=${RAWG_API_KEY}&search=${searchQuery}&page_size=20&ordering=-rating`
    : null;

  const { data: gamesData, loading, error } = useFetch(searchUrl);

  const gameList = gamesData?.results || [];
  const backgroundClass = "min-h-screen bg-sky-400 p-8 pt-20";

  const renderContent = (title, message, isError = false) => (
    <div className={backgroundClass}>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-6 text-center">
          {title}
        </h1>
        <div className="flex justify-center space-x-4 mb-10">
          <BackButton
            className="btn btn-sm btn-outline btn-secondary text-white border-2 hover:bg-white hover:text-gray-900 font-bold"
          >
            Torna Indietro
          </BackButton>
          <RouterLink
            to="/"
            className="btn btn-sm btn-outline btn-secondary text-white border-2 hover:bg-white hover:text-gray-900 font-bold"
          >
            Home Catalogo
          </RouterLink>
        </div>
        <p className={`text-center text-lg mt-10 ${isError ? 'text-red-700 font-bold' : 'text-gray-800'}`}>
          {message}
        </p>
      </div>
    </div>
  );

  if (!searchQuery) {
    return renderContent(
      "Risultati di Ricerca",
      "Inserisci un termine di ricerca nella barra in alto per trovare i giochi."
    );
  }

  if (loading) {
    return renderContent(
      `Risultati per: "${searchQuery}"`,
      "Caricamento risultati..."
    );
  }

  if (error) {
    return renderContent(
      `Risultati per: "${searchQuery}"`,
      `Errore nel caricamento dei dati: ${error.message || 'Errore sconosciuto.'}`,
      true 
    );
  }
  return (
    <div className={backgroundClass}>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8 border-b border-gray-800 pb-2">
          Risultati per: <span className="text-white">"{searchQuery}"</span>
        </h1>
        <div className="flex justify-start space-x-4 mb-8">
          <BackButton
            className="btn btn-md btn-outline btn-secondary text-gray-800 border-2 border-gray-800 hover:bg-red-500 hover:text-gray-900 font-bold"
          >
            Torna Indietro
          </BackButton>
          <RouterLink
            to="/"
            className="btn btn-md btn-outline btn-secondary text-gray-800 border-2 border-gray-800 hover:bg-red-500 hover:text-gray-900 font-bold"
          >
            Home Catalogo
          </RouterLink>
        </div>

        {gameList.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {gameList.map((game) => (
              <CardGame key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-800 text-xl mt-10">
            Nessun gioco trovato per **"{searchQuery}"**. Riprova con un termine diverso.
          </p>
        )}
      </div>
    </div>
  );
}
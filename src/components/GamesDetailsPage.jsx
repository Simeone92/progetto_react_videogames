import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import ToggleFavorite from './ToggleFavorite';
import Chatbox from '../components/Chatbox';
const BASE_API_URL = 'https://api.rawg.io/api/games/';
const API_KEY = '9725505ebbd548c3b390be11060050e5';
const LoadImage = ({ image, title, className = "" }) => (
  <img
    src={image || 'https://placehold.co/1200x675/1f2937/ffffff?text=No+Image'}
    alt={title}
    className={`w-full object-cover ${className}`}
    loading="lazy"
    style={{ height: '100%' }}
  />
);

export default function GameDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const gameUrl = id
    ? `${BASE_API_URL}${id}?key=${API_KEY}`
    : null;

  const { loading, data: game, error } = useFetch(gameUrl);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white p-8">
        <p className="text-2xl text-indigo-400 animate-pulse">Caricamento dettagli del gioco...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-900 text-red-400 p-8">
        <p className="text-2xl mb-4">Errore nel caricamento!</p>
        <p className="text-lg">Dettaglio: {error}</p>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white p-8">
        <p className="text-2xl">Nessun dettaglio del gioco trovato.</p>
      </div>
    );
  }

  const genresList = game.genres?.map(g => g.name).join(", ") || 'N/A';
  const platformsList = game.platforms?.map(p => p.platform.name).join(", ") || 'N/A';
  const developersList = game.developers?.map(d => d.name).join(", ") || 'N/A';
  const publishersList = game.publishers?.map(p => p.name).join(", ") || 'N/A';

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-12 pt-20">
      <header className="mb-8 md:mb-10 border-b border-gray-700 pb-4 md:pb-6 flex flex-wrap justify-between items-center gap-y-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-indigo-400 leading-tight min-w-0 flex-1">
          {game.name}
        </h1>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0 ml-auto">
          <div className="text-xl sm:text-3xl font-bold bg-yellow-400 text-gray-900 p-2 sm:p-3 rounded-xl flex-shrink-0">
            ⭐ {game.rating || 'N/A'}
          </div>
          <div className="flex-shrink-0">
            <ToggleFavorite game={game} />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <section className="lg:col-span-2 space-y-8">
          <figure className="overflow-hidden rounded-xl shadow-2xl">
            <LoadImage image={game.background_image} title={game.name} className="max-h-[70vh]" />
          </figure>

          <h2 className="text-3xl font-bold text-white border-b border-gray-700 pb-2">Descrizione Completa</h2>
          <p className="text-gray-300 whitespace-pre-wrap leading-relaxed text-lg">
            {game.description_raw || game.description || 'Nessuna descrizione dettagliata disponibile.'}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate(-1)}
              className="btn btn-outline btn-lg text-white border-indigo-500 hover:bg-indigo-600 hover:border-indigo-600 transition duration-300 font-bold w-full sm:w-auto"
            >
              Torna Indietro
            </button>
            {game.website && (
              <a
                href={game.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg bg-indigo-600 hover:bg-yellow-500 hover:text-gray-900 text-white font-semibold rounded-lg transition duration-300 shadow-md w-full sm:w-auto"
              >
                Visita il Sito Ufficiale
              </a>
            )}
          </div>
          <h2 className="text-3xl font-bold text-white border-b border-gray-700 pb-2 mt-12">Chat Gamers Realtime</h2>
          <div className="style-chatbox">
            <Chatbox game={game} />
          </div>
        </section>

        <aside className="lg:col-span-1 bg-gray-800 p-8 rounded-xl shadow-2xl h-fit">
          <h2 className="text-2xl font-bold mb-6 text-indigo-400 border-b border-indigo-500 pb-2">Informazioni Chiave</h2>
          <ul className="space-y-5 text-lg">
            <li className="flex justify-between items-start">
              <span className="font-semibold text-white">Generi:</span>
              <span className="text-gray-300 text-right max-w-[60%]">{genresList}</span>
            </li>
            <li className="flex justify-between items-start">
              <span className="font-semibold text-white">Piattaforme:</span>
              <span className="text-gray-300 text-right max-w-[60%]">{platformsList}</span>
            </li>
            <li className="flex justify-between items-start">
              <span className="font-semibold text-white">Sviluppatori:</span>
              <span className="text-gray-300 text-right max-w-[60%]">{developersList}</span>
            </li>
            <li className="flex justify-between items-start">
              <span className="font-semibold text-white">Editori:</span>
              <span className="text-gray-300 text-right max-w-[60%]">{publishersList}</span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
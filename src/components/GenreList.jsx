import React from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch'; 
const RAWG_API_KEY = '9725505ebbd548c3b390be11060050e5'; 
const API_URL = 'https://api.rawg.io/api';

export default function GenreList() {
  const genreUrl = `${API_URL}/genres?key=${RAWG_API_KEY}&ordering=name`;
  const { data: genresData, loading: isLoading, error: error } = useFetch(genreUrl);

  const genres = genresData?.results || [];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-48 bg-gray-900">
        <p className="text-xl text-indigo-400">Caricamento generi...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-500 bg-gray-900 mx-auto">
        <p className="font-bold mb-2">Errore nel caricamento dei generi:</p>
        <p className="text-sm">{error.message || "Verifica la chiave API e la connessione."}</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-900">
      <h2 className="text-3xl font-bold text-white mb-6 border-b-2 border-indigo-600 pb-2">
        Esplora per Genere
      </h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {genres.map((genre) => (
          <Link
            key={genre.id}
            to={`/genres/${genre.slug}`}
            className="group block rounded-xl overflow-hidden shadow-lg 
                       bg-gray-800 hover:bg-indigo-600 transition duration-300 transform hover:scale-[1.03] 
                       relative h-32 flex items-end"
          >
            <div 
              className="absolute inset-0 bg-center bg-cover transition duration-300 group-hover:scale-105"
              style={{ 
                  backgroundImage: `url(${genre.image_background})`,
              }}
              aria-hidden="true"
            ></div>
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition duration-300 flex items-end p-3">
                <div className="w-full">
                    <h3 className="text-lg font-bold text-white group-hover:text-yellow-300 leading-tight">
                        {genre.name}
                    </h3>
                    <p className="text-xs text-gray-400 group-hover:text-white mt-1">
                        {genre.games_count.toLocaleString()} giochi
                    </p>
                </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
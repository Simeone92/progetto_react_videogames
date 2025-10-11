import React from 'react';
import { Link } from 'react-router-dom';
const RouterLink = ({ to, className, children }) => (
  <Link to={to} className={className}>
    {children}
  </Link>
);

export default function CardGame({ game }) {
  const {
    background_image: image,
    name,
    released,
    slug,
    id,
    rating,
    genres
  } = game;

  const detailPath = `/games/${slug}/${id}`;
  const displayRating = rating ? rating.toFixed(2) : 'N/A';

  return (
    <article
      key={id}
      className="card card-compact sm:card-side bg-gray-800 shadow-xl border border-gray-700 
                 transition-all duration-300 overflow-hidden text-white w-full 
                 transform hover:scale-[1.01] hover:shadow-indigo-500/50"
    >
      <figure className="sm:w-48 w-full h-48 sm:h-auto overflow-hidden relative flex-shrink-0">
        <img
          src={image || 'https://placehold.co/400x300/1f2937/ffffff?text=No+Image'}
          alt={name}
          className="w-full h-full object-cover transition duration-500 ease-in-out hover:scale-110"
          loading="lazy"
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
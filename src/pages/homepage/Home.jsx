import React from 'react';
import { Link } from 'react-router-dom';
import CardGame from "../../components/CardGame";
import useFetch from "../../hooks/useFetch";

export default function Home() {
  const initialUrl = 'https://api.rawg.io/api/games?key=9725505ebbd548c3b390be11060050e5';
  const { data, loading, error, _updateUrl } = useFetch(initialUrl)
  const games = data?.results || [];

  return (
    <div className="container mx-auto p-4 pt-20 min-h-screen">
      <div className="text-center py-16 bg-gray-900 border-4 border-dashed border-cyan-400 rounded-lg mb-16 shadow-2xl shadow-purple-500/50 transition duration-500 hover:shadow-cyan-500/50">
        <h1 className="text-6xl font-black mb-4 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 animate-pulse">
          SIMULAZIONE AVVIATA 🌐
        </h1>
        <p className="text-xl text-red-400 mb-10 max-w-3xl mx-auto font-mono">
          [ ATTENZIONE ] Esplora la griglia di dati. Vai al catalogo manuale per testare l'interfaccia.
        </p>
        <Link
          to="/GameCatalog"
          className="btn btn-lg bg-cyan-500 border-none text-gray-900 font-extrabold shadow-lg transition duration-300 hover:bg-cyan-400 hover:scale-[1.02] active:scale-95 
                      shadow-cyan-500/50 hover:shadow-cyan-500/80"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-1-3m-6.25-10L6 7h12l.25-2L16 4H8z" /></svg>
          ACCEDI AL CATALOGO
        </Link>
      </div>
      <h2 className="text-4xl text-center mb-12 font-extrabold text-black tracking-wider border-b-2 border-purple-500 pb-4">
        GIOCHI : NUOVE ENTITÀ RILEVATE 👾
      </h2>
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 space-y-5">
          <span className="loading loading-ring loading-lg text-red-500"></span>
          <p className="ml-4 text-center text-gray-700 text-xl font-bold tracking-wider animate-pulse">
            ...inizializzazione sistema...
          </p>
          <p className="text-sm text-dark font-bold">
            Attendere prego.
          </p>
        </div>
      )}

      {error && (
        <div className="alert alert-error max-w-lg mx-auto mt-10 shadow-xl bg-red-900 border-red-500">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span className='text-lg font-bold text-red-300'>ERRORE DI CONNESSIONE AL NODO:</span>
            <span className='text-sm italic text-red-400'>{error.message}</span>
          </div>
        </div>
      )}
      {!loading && !error && games.length > 0 && (
        // ⭐ MODIFICA APPLICATA QUI: Massima 2 colonne (lg:grid-cols-2) per le card orizzontali
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {games.map((game) => (
            <CardGame key={game.id} game={game} />
          ))}
        </div>
      )}
      {!loading && !error && games.length === 0 && (
        <p className="text-center text-xl text-gray-500 py-10 font-mono">Nessuna entità di gioco trovata.</p>
      )}

    </div>
  );
} 

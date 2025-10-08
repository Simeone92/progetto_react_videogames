// src/navigation/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSupabaseSession } from '../../hooks/useSupabaseSession'; 
import User from '../../assets/user.png'; 

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // *** LOGICA DI AUTENTICAZIONE ***
 
  const { session, user, loading, handleLogout } = useSupabaseSession();
  const isAuthenticated = !!session;

  const handleInputChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();
    if (query === '') return;
    navigate(`/search?query=${query}`);
    setSearchTerm('');
  };

  return (
    <div className="navbar fixed top-0 z-50 bg-sky-400/50 backdrop-blur-md text-dark">

      {/* TITOLO/LOGO */}
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl text-red-400">
          Il Gameplay Infinito
        </Link>
      </div>

      {/* SEARCH BAR (Form) */}
      <form onSubmit={handleSearchSubmit} className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="Cerca un gioco..."
          value={searchTerm}
          onChange={handleInputChange}
          className="input w-24 md:w-auto text-dark placeholder-gray-400"
        />
      </form>

      <div className="dropdown dropdown-end dropdown-hover ml-2">
        {isAuthenticated && !loading && (
          <span className="font-bold text-gray-800 whitespace-nowrap">
             Ciao, {user?.user_metadata?.username || user?.email.split('@')[0] || 'Utente'}!
          </span>
        )}

        <div tabIndex={0} role="button" className={`btn btn-ghost btn-circle avatar ${loading ? 'opacity-50' : ''}`}>
          <div className="w-10 rounded-full">
            <img alt="Immagine utente" src={User} />
          </div>
        </div>

        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content bg-sky-400 rounded-box z-[999] mt-3 w-52 p-2 shadow">

          {loading && (
            <li><p className="text-gray-800 font-bold">Caricamento...</p></li>
          )}

          {!loading && isAuthenticated ? (
            <>
              <li>
                <p className="justify-between font-bold text-xl text-gray-800">
                  {/* Mostra username o parte dell'email se l'username non è disponibile */}
                  {user?.user_metadata?.username || user?.email.split('@')[0] || 'Profilo'}
                </p>
              </li>
              <li><a className='font-bold text-xl text-gray-800'>Settings</a></li>
              <li>
                <button onClick={handleLogout} className='font-bold text-xl text-red-700'>
                  Logout
                </button>
              </li>
            </>
          ) : (
            // VISUALIZZAZIONE UTENTE NON AUTENTICATO (Login/Register)
            <>
              <li>
                <Link to="/login" className="font-bold text-xl text-gray-800">
                  Accedi
                </Link>
              </li>
              <li>
                <Link to="/register" className="font-bold text-xl text-gray-800">
                  Registrati
                </Link>
              </li>
            </>
          )}

        </ul>
      </div>
    </div>
  );
}
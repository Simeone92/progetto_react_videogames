import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SessionContext from "../../context/SessionContext";
import User from "../../assets/user.png";

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { session, user, loading, handleLogout } = useContext(SessionContext);

  const isAuthenticated = !!session;

  const handleInputChange = (e) => setSearchTerm(e.target.value);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;
    navigate(`/search?query=${query}`);
    setSearchTerm("");
  };

  return (
    <nav className="navbar">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl text-red-400">
          Il Gameplay Infinito
        </Link>
      </div>

      <form onSubmit={handleSearchSubmit} className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="Cerca un gioco..."
          value={searchTerm}
          onChange={handleInputChange}
          className="input w-24 md:w-auto"
        />
      </form>

      <div className="dropdown dropdown-end dropdown-hover ml-2">
        {isAuthenticated && !loading && (
          <span>
            Ciao, {user?.user_metadata?.username || user?.email?.split("@")[0] || "Utente"}!
          </span>
        )}

        <div
          tabIndex={0}
          role="button"
          className={`btn btn-ghost btn-circle avatar ${loading ? "opacity-50" : ""}`}
        >
          <div className="w-10 rounded-full">
            <img alt="Immagine utente" src={User} />
          </div>
        </div>

        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content bg-sky-400 rounded-box mt-3 w-52 p-2 shadow"
        >
          {loading && <li>Caricamento...</li>}

          {!loading && isAuthenticated ? (
            <>
              <li>
                <p className="font-bold text-xl">
                  {user?.user_metadata?.username || user?.email.split("@")[0] || "Profilo"}
                </p>
              </li>
              <li>
                <Link to="/settings" className="font-bold text-xl">
                  Settings
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} className="font-bold text-xl text-red-700">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="font-bold text-xl">
                  Accedi
                </Link>
              </li>
              <li>
                <Link to="/register" className="font-bold text-xl">
                  Registrati
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SessionContext from "../../context/SessionContext";
import { useAvatar } from "../../context/AvatarContext";
import UserDefaultImg from "../../assets/user.png";

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { session, user, loading, handleLogout } = useContext(SessionContext);
  const { avatarUrl } = useAvatar();

  const isAuthenticated = !!session;

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;
    navigate(`/search?query=${query}`);
    setSearchTerm("");
  };

  return (
    <nav className="navbar bg-gradient-to-r from-sky-400 via-indigo-500 to-sky-500 text-white shadow-lg px-4">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl text-white">
          Il Gameplay Infinito
        </Link>
      </div>

      <form onSubmit={handleSearchSubmit} className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="Cerca un gioco..."
          value={searchTerm}
          onChange={handleInputChange}
          className="input input-sm bg-white text-black placeholder-gray-500"
        />
      </form>

      <div className="dropdown dropdown-end ml-4">
        <div className="flex items-center gap-3 cursor-pointer" tabIndex={0} role="button">
          {isAuthenticated && !loading && (
            <span className="text-sm md:text-base hidden sm:block">
              👋 Ciao,&nbsp;
              <strong>
                {user?.user_metadata?.username ||
                  user?.email?.split("@")[0] ||
                  "Utente"}
              </strong>
            </span>
          )}

          <div
            className={`btn btn-ghost btn-circle avatar ${loading ? "opacity-50" : ""}`}
          >
            <div className="w-10 rounded-full overflow-hidden ring ring-white ring-offset-2">
              <img
                alt="Avatar"
                src={avatarUrl || UserDefaultImg}
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 p-6 w-72 rounded-xl shadow-lg bg-gradient-to-r from-sky-400 via-indigo-500 to-sky-500 text-white"
          style={{ fontSize: "1.15rem", minHeight: "12rem", minWidth: "18rem" }}
        >
          {loading && (
            <li className="py-3 px-4 text-lg">
              <span>Caricamento...</span>
            </li>
          )}

          {!loading && isAuthenticated ? (
            <>
              <li className="py-3 px-4 hover:bg-indigo-600 rounded-md">
                <Link to="/user-page" className="font-bold text-lg">
                  Profilo
                </Link>
              </li>
              <li className="py-3 px-4 hover:bg-indigo-600 rounded-md">
                <Link to="/favorites" className="font-bold text-lg">
                  Preferiti
                </Link>
              </li>
              <li className="py-3 px-4 hover:bg-indigo-600 rounded-md">
                <button onClick={handleLogout} className="font-bold text-red-600 text-lg">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="py-3 px-4 hover:bg-indigo-600 rounded-md">
                <Link to="/login" className="font-bold text-green-600 text-lg">
                  Login
                </Link>
              </li>
              <li className="py-3 px-4 hover:bg-indigo-600 rounded-md">
                <Link to="/register" className="font-bold text-blue-600 text-lg">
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

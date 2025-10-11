import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SessionContext from "../../context/SessionContext";
import { useAvatar } from "../../hooks/useAvatar";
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
    <nav className="navbar bg-gradient-to-r from-sky-400 via-indigo-500 to-sky-500 text-white shadow-lg px-2 sm:px-4">
      <div className="flex-1 min-w-0">
        <Link to="/" className="btn btn-ghost normal-case text-lg sm:text-xl truncate max-w-full">
          Il Gameplay Infinito
        </Link>
      </div>
      <form onSubmit={handleSearchSubmit} className="flex gap-1 sm:gap-2 items-center mx-2 min-w-0 flex-shrink">
        <input
          type="text"
          placeholder="Cerca..."
          value={searchTerm}
          onChange={handleInputChange}
          className="input input-xs sm:input-sm bg-white text-black placeholder-gray-500 w-24 sm:w-auto"
        />
      </form>
      <div className="dropdown dropdown-end ml-1 sm:ml-4">
        <div className="flex items-center gap-1 sm:gap-3 cursor-pointer" tabIndex={0} role="button">
          {isAuthenticated && !loading && (
            <span className="text-xs sm:text-sm md:text-base hidden sm:block truncate max-w-[120px]">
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
            <div className="w-8 sm:w-10 rounded-full overflow-hidden ring ring-white ring-offset-2">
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
          className="menu menu-sm dropdown-content mt-3 p-4 sm:p-6 w-56 sm:w-72 rounded-xl shadow-lg bg-gradient-to-r from-sky-400 via-indigo-500 to-sky-500 text-white z-[1]"
          style={{ fontSize: "1rem" }} 
        >
          {loading && (
            <li className="py-2 px-3 text-base">
              <span>Caricamento...</span>
            </li>
          )}

          {!loading && isAuthenticated ? (
            <>
              <li className="py-2 px-3 hover:bg-indigo-600 rounded-md">
                <Link to="/user-page" className="font-bold text-base">
                  Profilo
                </Link>
              </li>
              <li className="py-2 px-3 hover:bg-indigo-600 rounded-md">
                <Link to="/preferiti" className="font-bold text-base">
                  Preferiti
                </Link>
              </li>
              <li className="py-2 px-3 hover:bg-indigo-600 rounded-md">
                <button onClick={handleLogout} className="font-bold text-red-600 text-base">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="py-2 px-3 hover:bg-indigo-600 rounded-md">
                <Link to="/login" className="font-bold text-white text-base">
                  Login
                </Link>
              </li>
              <li className="py-2 px-3 hover:bg-indigo-600 rounded-md">
                <Link to="/register" className="font-bold text-white text-base">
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
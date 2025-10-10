import { useRef, useState, useContext } from 'react';
import supabase from '../../supabase/supabase-client';
import { useSupabaseSession } from '../../hooks/useSupabaseSession';
import { useAvatar } from '../../hooks/useAvatar';
import { FiCamera } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import FavoritesContext from '../../context/FavoritesContext';

export default function AccountPage() {
  const { user, loading, handleLogout } = useSupabaseSession();
  const { avatarUrl, refreshAvatar } = useAvatar();
  const { favorites } = useContext(FavoritesContext);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const favoriteGames = favorites.slice(0, 3);

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file || !user) {
      setErrorMsg('File o utente non valido');
      return;
    }

    setUploading(true);
    setErrorMsg('');
    setSuccess(false);

    const filePath = `${user.id}/avatar.png`;

    const { error } = await supabase.storage
      .from('avatars')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

    setUploading(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setSuccess(true);
      refreshAvatar();
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="alert alert-warning shadow-lg max-w-md mx-auto">
          <span>Devi essere loggato per vedere questa pagina.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center p-8 w-full min-h-screen text-white overflow-x-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-purple-700 via-blue-600 to-sky-700 opacity-70 -z-10"></div>
      <div className="card w-full max-w-xl bg-gradient-to-tr from-blue-500 to-sky-700 text-black shadow-xl rounded-lg overflow-hidden mb-12">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center mb-6 text-black">👤 Il tuo account</h2>

          <div className="flex flex-col items-center space-y-4 mb-6 relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Avatar utente"
                className="w-36 h-36 rounded-full object-cover shadow-lg ring-4 ring-primary"
              />
            ) : (
              <div className="w-36 h-36 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 text-6xl font-bold ring-4 ring-primary">
                {user.email?.[0].toUpperCase() || 'U'}
              </div>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="absolute bottom-2 right-2 bg-primary rounded-full p-2 text-white shadow-lg hover:bg-primary-focus transition"
              title="Cambia avatar"
            >
              <FiCamera size={22} />
            </button>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleAvatarChange}
              disabled={uploading}
            />
          </div>

          <div className="space-y-2 text-sm text-black">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Username:</strong> {user.user_metadata?.username || 'Non disponibile'}</p>
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Data iscrizione:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
          </div>

          {uploading && (
            <p className="mt-3 text-center text-info font-medium animate-pulse">
              ⏳ Upload in corso...
            </p>
          )}

          {success && (
            <div className="alert alert-success mt-4 shadow-lg max-w-xs mx-auto">
              ✅ Avatar aggiornato con successo!
            </div>
          )}

          {errorMsg && (
            <div className="alert alert-error mt-4 shadow-lg max-w-xs mx-auto">
              ❌ {errorMsg}
            </div>
          )}

          <div className="mt-10 flex justify-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="btn btn-primary text-black font-bold bg-indigo-600 hover:bg-indigo-700 border-none transition duration-300"
            >
              Torna alla Home
            </button>

            <button
              onClick={handleLogout}
              className="btn btn-error text-black font-bold bg-error-600 hover:bg-error-700 border-none transition duration-300"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
      <div className="w-full max-w-6xl">
        <div className="relative mb-6">
          <h3 className="text-3xl font-bold text-black text-center">⭐ I tuoi giochi preferiti</h3>
        </div>
        {favoriteGames.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {favoriteGames.map((game) => (
                <div
                  key={game.game_id}
                  onClick={() => navigate(`/games/${encodeURIComponent(game.game_name)}/${game.game_id}`)}
                  className="card bg-gradient-to-br from-blue-900/50 to-purple-900/50 backdrop-blur-sm shadow-xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all duration-300"
                >
                  <figure className="h-56 overflow-hidden">
                    <img
                      src={game.game_image || '/placeholder-game.jpg'}
                      alt={game.game_name}
                      className="w-full h-full object-cover"
                    />
                  </figure>
                  <div className="card-body p-4">
                    <h4 className="card-title text-lg text-black line-clamp-2">
                      {game.game_name}
                    </h4>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={() => navigate('/preferiti')}
                className="btn btn-primary btn-wide btn-lg"
              >
                Visualizza tutti i preferiti
              </button>
            </div>
          </>
        ) : (
          <div className="card bg-gradient-to-br from-blue-900/30 to-purple-900/30 backdrop-blur-sm shadow-xl">
            <div className="card-body text-center py-12">
              <p className="text-xl text-white/70 mb-4">Non hai ancora giochi preferiti</p>
              <button
                onClick={() => navigate('/')}
                className="btn btn-primary"
              >
                Scopri i giochi
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
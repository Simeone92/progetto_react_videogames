import { useRef, useState, useEffect } from 'react';
import supabase from '../../supabase/supabase-client';
import { useSupabaseSession } from '../../hooks/useSupabaseSession';
import { FiCamera } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function AccountPage() {
  const { user, loading, handleLogout, refreshUser } = useSupabaseSession();
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [avatarUrl, setAvatarUrl] = useState(null);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.id) {
      fetchAvatar(`${user.id}/avatar.png`);
    }
  }, [user]);

  const fetchAvatar = async (path) => {
    try {
      const response = await supabase.storage.from('avatars').download(path);
      if (response.error) throw response.error;
      const url = URL.createObjectURL(response.data);
      setAvatarUrl(url);
    } catch (error) {
      console.error('Errore nel download avatar:', error.message);
      setAvatarUrl(null);
    }
  };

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
      fetchAvatar(filePath);
      if (typeof refreshUser === 'function') refreshUser(); // aggiorna navbar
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
    <div className="relative flex flex-col items-center justify-center p-8 text-center w-full min-h-screen text-white overflow-x-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-sky-900 opacity-70 -z-10"></div>

      <div className="card w-full max-w-xl bg-gradient-to-tr from-blue-950 to-sky-900 text-white shadow-xl rounded-lg overflow-hidden">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center mb-6 text-white">👤 Il tuo account</h2>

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

          <div className="space-y-2 text-sm">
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
    </div>
  );
}

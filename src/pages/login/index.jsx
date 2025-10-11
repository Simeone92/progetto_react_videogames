import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import supabase from '../../supabase/supabase-client';
import { LoginSchema, getErrors, validateField } from '../../lib/validationForm';
import InputField from '../../components/InputField';
import { Gamepad2, Joystick, Trophy, Zap, Star, Sparkles, CheckCircle } from 'lucide-react'; // Importata CheckCircle

export default function LoginPage() {
  const navigate = useNavigate();
  const [formState, setFormState] = useState({ email: '', password: '' });
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [particles, setParticles] = useState([]);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false); // NUOVO STATO PER IL BANNER

  useEffect(() => {
    const icons = [Gamepad2, Joystick, Trophy, Zap, Star, Sparkles];
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      Icon: icons[Math.floor(Math.random() * icons.length)],
      left: Math.random() * 100,
      animationDuration: 15 + Math.random() * 20,
      animationDelay: Math.random() * 5,
      size: 24 + Math.random() * 32,
      opacity: 0.1 + Math.random() * 0.3,
    }));
    setParticles(newParticles);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    const error = validateField(LoginSchema, name, value);
    setFormErrors(prev => ({ ...prev, [name]: error }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setShowSuccessBanner(false); // Nasconde eventuali banner precedenti

    const parsed = LoginSchema.safeParse(formState);
    if (!parsed.success) {
      setFormErrors(getErrors(parsed.error));
      setLoading(false);
      return;
    }

    try {
      const { error: supabaseError } = await supabase.auth.signInWithPassword(parsed.data);
      if (supabaseError) {
        alert(`Errore di accesso: ${supabaseError.message}`);
      } else {
        // MOSTRA BANNER CUSTOMIZZATO E RITARDA IL REINDIRIZZAMENTO
        setShowSuccessBanner(true);
        setLoading(false); // Terminare lo stato di loading sul bottone

        // Ritarda la navigazione di 2 secondi per visualizzare il banner
        setTimeout(() => {
          navigate("/");
        }, 2000);

        return; // Non eseguire il finally/setLoading se c'è un reindirizzamento
      }
    } catch (err) {
      console.error("Errore login:", err);
      alert("Errore inaspettato. Riprova.");
    } finally {
      // Se c'è stato un errore (e non un reindirizzamento), disabilita il loading.
      if (!showSuccessBanner) {
        setLoading(false);
      }
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-8 text-center w-full min-h-screen text-white overflow-x-hidden">

      {/* Sfondo sfumato */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-sky-900 opacity-50"></div>

      {/* Particelle animate */}
      <div className="fixed inset-0 overflow-hidden">
        {particles.map((particle) => {
          const Icon = particle.Icon;
          return (
            <div
              key={particle.id}
              className="absolute"
              style={{
                left: `${particle.left}%`,
                bottom: '-10%',
                animation: `float ${particle.animationDuration}s linear infinite`,
                animationDelay: `${particle.animationDelay}s`,
                opacity: particle.opacity,
              }}
            >
              <Icon
                size={particle.size}
                className="text-white"
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.3))',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* BANNER DI SUCCESSO CUSTOMIZZATO (DAISYUI ALERT) */}
      {showSuccessBanner && (
        <div className="fixed top-0 left-0 w-full z-50 p-4 transition-transform duration-500 ease-in-out transform translate-y-0">
          <div className="alert alert-success shadow-xl max-w-lg mx-auto bg-green-600 border-none text-white font-bold animate-pulse">
            <CheckCircle size={24} className="stroke-current flex-shrink-0 h-6 w-6 text-white" />
            <div className="text-left">
              <h3 className="text-xl font-bold">Accesso Riuscito!</h3>
              <div className="text-sm">Reindirizzamento in corso, bentornato! 🚀</div>
            </div>
            <span className="loading loading-spinner text-white ml-4"></span>
          </div>
        </div>
      )}

      {/* Contenuto principale */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full mt-16">
        <h1 className="text-5xl md:text-6xl font-black mb-8 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse drop-shadow-lg">
          IL GAMEPLAY INFINITO
        </h1>
        <form onSubmit={onSubmit} className="w-full max-w-sm bg-white p-10 space-y-4 rounded-xl shadow-2xl border-t-4 border-sky-700 text-gray-800">
          <h2 className="text-4xl font-extrabold text-center mb-6">Accedi</h2>

          <InputField
            name="email"
            label="Email"
            type="email"
            value={formState.email}
            onChange={handleChange}
            error={formErrors.email}
            loading={loading}
          />

          <InputField
            name="password"
            label="Password"
            type="password"
            value={formState.password}
            onChange={handleChange}
            error={formErrors.password}
            loading={loading}
            autoComplete="current-password"
          />

          <button
            type="submit"
            disabled={loading || showSuccessBanner} // Disabilita il pulsante durante l'attesa del reindirizzamento
            className={`btn w-full text-lg font-bold text-white bg-sky-600 hover:bg-sky-700 ${loading || showSuccessBanner ? 'btn-disabled loading' : ''}`}
          >
            {loading ? 'Accesso in corso...' : 'Accedi'}
          </button>

          <p className="text-center text-sm text-gray-600 pt-2">
            Non hai un account? <Link to="/register" className="font-bold text-sky-700 hover:underline">Registrati</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
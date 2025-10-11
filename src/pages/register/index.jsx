import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import supabase from '../../supabase/supabase-client';
import { RegisterSchema, getErrors, validateField } from '../../lib/validationForm';
import InputField from '../../components/InputField';
import { Gamepad2, Joystick, Trophy, Zap, Star, Sparkles, Mail, CheckCircle } from 'lucide-react'; 

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formState, setFormState] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    username: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [particles, setParticles] = useState([]);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false); 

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
    setFormState((prev) => ({ ...prev, [name]: value }));

    const error = validateField(RegisterSchema, name, value);
    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setShowSuccessBanner(false); 

    const parsed = RegisterSchema.safeParse(formState);
    if (!parsed.success) {
      setFormErrors(getErrors(parsed.error));
      setLoading(false);
      return;
    }

    try {
      const { error: supabaseError } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          data: {
            first_name: parsed.data.firstName,
            last_name: parsed.data.lastName,
            username: parsed.data.username,
          },
        },
      });

      if (supabaseError) {
        alert(`Errore di registrazione: ${supabaseError.message}`);
      } else {
        setShowSuccessBanner(true);
        setLoading(false); 
        setTimeout(() => {
          navigate('/');
        }, 3000);
        
        return;
      }
    } catch (error) {
      console.error('Errore registrazione:', error);
      alert('Errore imprevisto. Riprova.');
    } finally {
      if (!showSuccessBanner) {
        setLoading(false);
      }
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-8 text-center w-full min-h-screen text-white overflow-x-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-sky-900 opacity-50"></div>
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
      {showSuccessBanner && (
        <div className="fixed top-0 left-0 w-full z-50 p-4 transition-transform duration-500 ease-in-out transform translate-y-0">
          <div className="alert alert-info shadow-xl max-w-lg mx-auto bg-sky-600 border-none text-white font-bold animate-pulse">
            <Mail size={24} className="stroke-current flex-shrink-0 h-6 w-6 text-white" />
            <div className="text-left">
              <h3 className="text-xl font-bold">Registrazione Riuscita!</h3>
              <div className="text-sm">Controlla la tua email per confermare l'account. Reindirizzamento...</div>
            </div>
            <span className="loading loading-spinner text-white ml-4"></span>
          </div>
        </div>
      )}
      <div className="relative z-10 flex flex-col items-center justify-center w-full mt-16">
        <h1 className="text-5xl md:text-6xl font-black mb-8 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse drop-shadow-lg">
          IL GAMEPLAY INFINITO
        </h1>
        <form
          onSubmit={onSubmit}
          className="w-full max-w-lg bg-white p-10 space-y-4 rounded-xl shadow-2xl border-t-4 border-sky-700 text-gray-800"
        >
          <h2 className="text-4xl font-extrabold text-center mb-6">Crea un Account</h2>

          <InputField
            name="email"
            label="Email"
            type="email"
            value={formState.email}
            onChange={handleChange}
            error={formErrors.email}
            loading={loading}
            placeholder="es. nome@email.com"
            tooltip="Inserisci un indirizzo email valido"
          />

          <div className="flex flex-col sm:flex-row gap-4"> 
            <InputField
              name="firstName"
              label="Nome"
              value={formState.firstName}
              onChange={handleChange}
              error={formErrors.firstName}
              loading={loading}
              placeholder="Mario"
              tooltip="Inserisci il tuo nome"
            />
            <InputField
              name="lastName"
              label="Cognome"
              value={formState.lastName}
              onChange={handleChange}
              error={formErrors.lastName}
              loading={loading}
              placeholder="Rossi"
              tooltip="Inserisci il tuo cognome"
            />
          </div>

          <InputField
            name="username"
            label="Username"
            value={formState.username}
            onChange={handleChange}
            error={formErrors.username}
            loading={loading}
            placeholder="username123"
            tooltip="Scegli un username unico"
          />

          <InputField
            name="password"
            label="Password"
            type="password"
            value={formState.password}
            onChange={handleChange}
            error={formErrors.password}
            loading={loading}
            autoComplete="new-password"
            placeholder="Min. 6 caratteri"
            tooltip="Usa almeno 6 caratteri. Meglio se includi numeri e lettere"
          />

          <button
            type="submit"
            disabled={loading || showSuccessBanner}
            className={`btn w-full text-lg font-bold text-white bg-sky-600 hover:bg-sky-700 ${loading || showSuccessBanner ? 'btn-disabled loading' : ''}`}
          >
            {loading ? 'Registrazione in corso...' : 'Registrati ora'}
          </button>

          <p className="text-center text-sm text-gray-600 pt-2">
            Hai già un account?{' '}
            <Link to="/login" className="font-bold text-sky-700 hover:underline">
              Accedi
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../supabase/supabase-client';
import { RegisterSchema, getErrors, validateField } from '../../lib/validationForm';
import InputField from '../../components/InputField';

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));

    const error = validateField(RegisterSchema, name, value);
    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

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
        alert('Registrazione completata! Controlla la tua email per confermare.');
        navigate('/');
      }
    } catch (error) {
      console.error('Errore registrazione:', error);
      alert('Errore imprevisto. Riprova.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4 pt-16 bg-sky-400">
      <form
        onSubmit={onSubmit}
        className="card w-full max-w-lg bg-white p-10 space-y-4 rounded-xl shadow-2xl border-t-4 border-sky-700"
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

        <div className="flex gap-4">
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
          disabled={loading}
          className={`btn w-full text-lg font-bold text-white bg-sky-600 hover:bg-sky-700 ${loading ? 'btn-disabled loading' : ''
            }`}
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
  );
}

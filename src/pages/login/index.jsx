import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../supabase/supabase-client';
import { LoginSchema, getErrors, validateField } from '../../lib/validationForm';
import InputField from '../../components/InputField';

export default function LoginPage() {
  const navigate = useNavigate();
  const [formState, setFormState] = useState({ email: '', password: '' });
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    const error = validateField(LoginSchema, name, value);
    setFormErrors(prev => ({ ...prev, [name]: error }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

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
        alert("Accesso effettuato! ✅");
        navigate("/");
      }
    } catch (err) {
      console.error("Errore login:", err);
      alert("Errore inaspettato. Riprova.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4 pt-16 bg-sky-400">
      <form onSubmit={onSubmit} className="card w-full max-w-sm bg-white p-10 space-y-4 rounded-xl shadow-2xl border-t-4 border-sky-700">
        <h2 className="text-4xl font-extrabold text-center mb-6">Accedi</h2>
        <InputField name="email" label="Email" type="email" value={formState.email} onChange={handleChange} error={formErrors.email} loading={loading} />
        <InputField name="password" label="Password" type="password" value={formState.password} onChange={handleChange} error={formErrors.password} loading={loading} autoComplete="current-password" />
        <button type="submit" disabled={loading} className={`btn w-full text-lg font-bold text-white bg-sky-600 hover:bg-sky-700 ${loading ? 'btn-disabled loading' : ''}`}>
          {loading ? 'Accesso in corso...' : 'Accedi'}
        </button>

        <p className="text-center text-sm text-gray-600 pt-2">
          Non hai un account? <Link to="/register" className="font-bold text-sky-700 hover:underline">Registrati</Link>
        </p>
      </form>
    </div>
  );
}
// src/context/SessionContext.jsx

import { createContext, useState, useEffect } from "react";
import supabase from "../supabase/supabase-client";

const SessionContext = createContext(null);

export const SessionProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // <--- Stato chiave

  useEffect(() => {
    // 1. Prendi la sessione attuale
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setLoading(false); // <--- Stato impostato su false dopo il controllo iniziale
    });

    // 2. Listener per cambiamenti di stato auth
    const { subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      // Non impostiamo loading qui, si basa solo sul primo check.
    });

    return () => subscription?.unsubscribe();
  }, []);

  // Funzione logout
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Errore logout:", error.message);
    } else {
      setSession(null);
      setUser(null);
    }
  };

  return (
    <SessionContext.Provider value={{ session, user, loading, handleLogout }}>
      {children}
    </SessionContext.Provider>
  );
};

export default SessionContext;
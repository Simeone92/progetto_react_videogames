import { useEffect, useState } from 'react';
import supabase from '../supabase/supabase-client';

export const useSupabaseSession = () => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const getSession = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          console.error("Errore nel recupero della sessione:", error.message);
        }

        if (!mounted) return;

        if (session?.user) {
          setSession(session);
          setUser(session.user);
        }

        setLoading(false);
      } catch (err) {
        console.error("Errore inatteso:", err);
        setLoading(false);
      }
    };

    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
  };

  return {
    session,
    user,
    loading,
    handleLogout,
  };
};
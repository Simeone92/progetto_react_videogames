import { createContext, useState, useEffect } from "react";
import supabase from "../supabase/supabase-client";

const SessionContext = createContext(null);

export const SessionProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data?.session) {
        setSession(data.session);
        setUser(data.session.user);
      }
      setLoading(false);
    };

    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Errore durante il logout:", error.message);
    } else {
      setSession(null);
      setUser(null);
    }
  };

  return (
    <SessionContext.Provider
      value={{ session, user, loading, handleLogout }}
    >
      {children}
    </SessionContext.Provider>
  );
};

export default SessionProvider;
export { SessionContext };

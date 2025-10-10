import { useState, useContext } from "react";
import supabase from "../supabase/supabase-client";
import SessionContext from "../context/SessionContext";
import RealtimeChat from "./RealtimeChat";

export default function Chatbox({ game }) {
  const { user, loading } = useContext(SessionContext);
  const [message, setMessage] = useState("");

  const handleMessageSubmit = async (e) => {
    e.preventDefault();
    if (loading) {
      console.warn("Sessione in caricamento. Attendi.");
      return;
    }
    if (!user) {
      alert("Devi effettuare il login per inviare messaggi");
      return;
    }
    if (!game || !game.id) {
      console.error("Errore: Impossibile inviare il messaggio. L'ID del gioco è mancante.");
      return;
    }
    if (message.trim().length === 0) return;

    const numericGameId = Number(game.id);

    if (isNaN(numericGameId)) {
      console.error("ID del gioco non valido o non numerico.");
      return;
    }

    const senderUsername = user.user_metadata?.username || user.email;
    const { error } = await supabase.from("messages").insert([
      {
        context: message,
        profile_id: user.id,
        profile_username: senderUsername,
        game_id: numericGameId,
      },
    ]);

    if (error) {
      console.error("Errore inserimento messaggio:", error);
    } else {
      setMessage("");
    }
  };

  const isInputDisabled = !user || loading || !game || !game.id;
  const isButtonDisabled = isInputDisabled || message.trim().length === 0;

  return (
    <section
      className="mt-12 w-full max-w-4xl mx-auto bg-gray-800 rounded-xl shadow-2xl border border-gray-700 overflow-hidden" 
      aria-label="Chat dei giocatori"
    >
      <header className="p-4 border-b border-gray-700 bg-gray-900">
        <h2 className="text-2xl font-extrabold text-cyan-400">
          CHAT DELLA COMMUNITY
        </h2>
      </header>
      <div className="h-96 overflow-y-auto p-4 hide-scrollbar">
        <RealtimeChat game={game} />
      </div>

      <footer className="p-4 border-t border-gray-700 bg-gray-900">
        <form onSubmit={handleMessageSubmit} className="flex gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={user ? "Scrivi il tuo messaggio..." : "Effettua il login per chattare"}
            disabled={isInputDisabled}
            className="flex-1 min-w-0 px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-base"
          />
          <button
            type="submit"
            disabled={isButtonDisabled}
            className="px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-500 transition-colors  disabled:cursor-not-allowed"
          >
            INVIA
          </button>
        </form>
      </footer>
    </section>
  );
}
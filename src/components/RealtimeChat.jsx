import { useState, useEffect, useRef } from 'react';
import supabase from '../supabase/supabase-client';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/it';

dayjs.extend(relativeTime);
dayjs.locale('it');

const USER_COLORS = [
  'text-red-400',
  'text-blue-400',
  'text-green-400',
  'text-yellow-400',
  'text-purple-400',
  'text-pink-400',
  'text-indigo-400',
  'text-teal-400',
];
const hashString = (str) => {
  let hash = 5381;
  let i = str.length;
  while (i) {
    hash = (hash * 33) ^ str.charCodeAt(--i);
  }
  return hash >>> 0; 
};
const getColorClassName = (username) => {
  if (!username) return 'text-white';
  const hashValue = hashString(username);
  const index = hashValue % USER_COLORS.length;
  return USER_COLORS[index];
};
export default function RealtimeChat({ game }) {
  const messagesEndRef = useRef(null);

  // Dati dello stato
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const gameId = Number(game?.id);
  const scrollSmoothToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollSmoothToBottom();
  }, [messages]);
  useEffect(() => {
    if (!gameId || isNaN(gameId)) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setMessages([]);

    const channel = supabase.channel(`game_chat_${gameId}`);

    channel.on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `game_id=eq.${gameId}`
      },
      (payload) => {
        setMessages((currentMessages) => [...currentMessages, payload.new]);
      }
    ).subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        const fetchInitialMessages = async () => {
          const { data, error } = await supabase
            .from('messages')
            .select('id, context, profile_username, updated_at')
            .eq('game_id', gameId)
            .order('updated_at', { ascending: true }) 
            .limit(50);

          if (error) {
            console.error('Errore nel fetch iniziale dei messaggi:', error);
          } else {
            setMessages(data || []);
          }
          setLoading(false);
        };
        fetchInitialMessages();
      }
    });

    return () => {
      supabase.removeChannel(channel);
    };

  }, [gameId]);
  if (!gameId || isNaN(gameId)) {
    return <p className="text-center text-gray-500 italic p-4">In attesa dei dati del gioco per avviare la chat...</p>;
  }

  if (loading) {
    return <p className="text-center text-indigo-400 p-4">Caricamento messaggi...</p>;
  }

  if (messages.length === 0) {
    return <p className="text-center text-gray-500 p-4">Sii il primo a inviare un messaggio! 💬</p>;
  }
  return (
    <div className="flex flex-col h-full justify-end">
      <ul className="overflow-y-auto pt-4 pb-1">
        {messages.map((msg) => (
          <li key={msg.id} className="mb-3">
            <div className={`font-bold ${getColorClassName(msg.profile_username)} flex justify-between items-center`}>
              <span>{msg.profile_username || 'Utente Sconosciuto'}:</span>
              <span className="text-xs font-normal text-gray-500">
                {dayjs(msg.updated_at).fromNow()}
              </span>
            </div>
            <p className="text-gray-300 ml-2 whitespace-pre-wrap">{msg.context}</p>
          </li>
        ))}
        <div ref={messagesEndRef} />
      </ul>
    </div>
  );
}
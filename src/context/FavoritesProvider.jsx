import React, { useState, useEffect, useCallback } from "react";
import FavoritesContext from "./FavoritesContext";
import { useSupabaseSession } from "../hooks/useSupabaseSession"; 
import supabase from "../supabase/supabase-client";

export default function FavoritesProvider({ children }) {
  const session = useSupabaseSession(); 
  const [favorites, setFavorites] = useState([]);

  const getFavorites = useCallback(async () => {
    if (!session?.user) return;
    const { data, error } = await supabase
      .from("favorites")
      .select("*")
      .eq("user_id", session.user.id);
    if (!error) setFavorites(data);
    else console.error(error);
  }, [session]);

  const addFavorite = async (game) => {
    if (!session?.user) return;
    const { error } = await supabase.from("favorites").insert([
      {
        user_id: session.user.id,
        game_id: game.id,
        game_name: game.name,
        game_image: game.background_image,
      },
    ]);
    if (error) console.error(error);
  };

  const removeFavorite = async (gameId) => {
    if (!session?.user) return;
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("game_id", gameId)
      .eq("user_id", session.user.id);
    if (error) console.error(error);
  };

  useEffect(() => {
    if (session) {
      getFavorites();

      const channel = supabase
        .channel("favorites")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "favorites" },
          getFavorites
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [session, getFavorites]);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}
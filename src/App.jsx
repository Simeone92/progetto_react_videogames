// src/App.jsx
import React from "react";
import { RouterProvider } from "react-router-dom";
import router from "./routing/router";
import { SessionProvider } from "./context/SessionContext";
import SessionContext from "./context/SessionContext";
import AvatarProvider from "./context/AvatarContext";
import FavoritesProvider from "./context/FavoritesProvider";

export default function App() {
  return (
    <SessionProvider>
      <FavoritesProvider>
        <AppWithSession />
      </FavoritesProvider>
    </SessionProvider>
  );
}

function AppWithSession() {
  const { user } = React.useContext(SessionContext);

  return (
    <AvatarProvider user={user}>
      <RouterProvider router={router} />
    </AvatarProvider>
  );
}

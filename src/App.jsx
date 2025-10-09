// src/App.jsx
import React from "react";
import { RouterProvider } from "react-router-dom";
import router from "./routing/router";
import { SessionProvider } from "./context/SessionContext";
import SessionContext from "./context/SessionContext";
import { AvatarProvider } from "./context/AvatarContext";

export default function App() {
  return (
    <SessionProvider>
      <AppWithSession />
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

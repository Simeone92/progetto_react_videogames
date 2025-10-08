import React from "react";
import { RouterProvider } from "react-router-dom";
import router from "./routing/router";
import { SessionProvider } from "./context/SessionContext";

export default function App() {
  return (
    <SessionProvider>
      <RouterProvider router={router} />
    </SessionProvider>
  );
}



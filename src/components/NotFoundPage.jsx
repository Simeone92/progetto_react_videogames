import React from "react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-6">Oops! Pagina non trovata.</p>
      <a href="/" className="btn btn-primary">Torna alla homepage</a>
    </div>
  );
}


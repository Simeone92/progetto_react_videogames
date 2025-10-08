import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom'; // Importa Navigate e Outlet
import SessionContext from '../context/SessionContext';
import AuthGuardPage from '../pages/AuthGuardPage/index.jsx';

const LoadingSpinner = () => (
  <div className="pt-20 text-center text-white">
    <p>Verifica dello stato di accesso...</p>
  </div>
);

// NOTA: Non accettiamo più ProtectedComponent come prop
const ProtectedWrapper = () => {
  const { session, loading } = useContext(SessionContext);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (session) {
    return <Outlet />; // <--- ESSENZIALE per far apparire i componenti figli
} else {
    return <AuthGuardPage />; 
}
};

export default ProtectedWrapper;
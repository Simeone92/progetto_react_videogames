import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom'; 
import SessionContext from '../context/SessionContext';
import AuthGuardPage from '../pages/AuthGuardPage/index.jsx';

const LoadingSpinner = () => (
  <div className="pt-20 text-center text-white">
    <p>Verifica dello stato di accesso...</p>
  </div>
);
const ProtectedWrapper = () => {
  const { session, loading } = useContext(SessionContext);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (session) {
    return <Outlet />; 
} else {
    return <AuthGuardPage />; 
}
};

export default ProtectedWrapper;
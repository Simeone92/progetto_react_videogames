
import React from 'react';
import { Link } from 'react-router-dom'; 

const AuthGuardPage = () => {
  return (
    <div style={{ 
        padding: '50px', 
        textAlign: 'center', 
        minHeight: '70vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center' 
    }}>
      <h2>Accesso Riservato</h2>
      <p>
        Per visualizzare i contenuti di questa sezione, devi effettuare l'accesso o registrarti.
      </p>
      <div style={{ marginTop: '20px' }}>
        <Link 
          to="/register" 
          style={{ 
            margin: '10px', 
            padding: '10px 20px', 
            backgroundColor: '#4CAF50', 
            color: 'white', 
            textDecoration: 'none', 
            borderRadius: '5px' 
          }}
        >
          Registrati Ora
        </Link>
        
        <Link 
          to="/login" 
          style={{ 
            margin: '10px', 
            padding: '10px 20px',
            backgroundColor: '#007BFF', 
            color: 'white', 
            textDecoration: 'none', 
            borderRadius: '5px' 
          }}
        >
          Accedi
        </Link>
      </div>
    </div>
  );
};

export default AuthGuardPage;
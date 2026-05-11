import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Pages.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Página Não Encontrada</h2>
        <p>Desculpe, a página que você está procurando não existe.</p>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/')}
        >
          Voltar para Inicial
        </button>
      </div>
    </div>
  );
};

export default NotFound;

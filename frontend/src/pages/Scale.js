import React, { useEffect, useState } from 'react';
import { scaleService } from '../services/api';
import './Pages.css';

const Scale = () => {
  const [scales, setScales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScales();
  }, []);

  const fetchScales = async () => {
    try {
      const response = await scaleService.list();
      setScales(response.data.scales);
    } catch (error) {
      console.error('Erro ao buscar escalas:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>📅 Escala de Limpeza</h1>
        <p>Visualize e gerencie as escalas de limpeza</p>
      </div>

      {loading ? (
        <div className="loading">Carregando...</div>
      ) : (
        <div className="scales-list">
          {scales.length === 0 ? (
            <div className="empty-state">
              <p>Nenhuma escala disponível</p>
            </div>
          ) : (
            scales.map(scale => (
              <div key={scale._id} className="scale-card card">
                <div className="scale-header">
                  <h3>Semana {scale.week}</h3>
                  <span className="badge badge-completed">{scale.status}</span>
                </div>
                <p><strong>Responsável:</strong> {scale.resident.name}</p>
                <p><strong>Apartamento:</strong> {scale.resident.apartment}</p>
                <p><strong>Áreas:</strong> {scale.areas.join(', ')}</p>
                <p><strong>Até:</strong> {new Date(scale.endDate).toLocaleDateString('pt-BR')}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Scale;

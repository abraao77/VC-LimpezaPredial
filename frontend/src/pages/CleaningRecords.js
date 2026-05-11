import React, { useState } from 'react';
import { cleaningRecordService } from '../services/api';
import './Pages.css';

const CleaningRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const response = await cleaningRecordService.list();
      setRecords(response.data.records);
    } catch (error) {
      console.error('Erro ao buscar registros:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>📋 Registros de Limpeza</h1>
        <p>Acompanhe os registros de limpeza enviados</p>
      </div>

      {loading ? (
        <div className="loading">Carregando...</div>
      ) : (
        <div className="records-list">
          {records.length === 0 ? (
            <div className="empty-state">
              <p>Nenhum registro de limpeza encontrado</p>
            </div>
          ) : (
            records.map(record => (
              <div key={record._id} className="record-card card">
                <div className="record-header">
                  <h3>{record.resident.name} - Semana {record.week}</h3>
                  <span className={`badge badge-${record.status === 'concluído' ? 'completed' : 'pending'}`}>
                    {record.status}
                  </span>
                </div>
                <p><strong>Data:</strong> {new Date(record.createdAt).toLocaleDateString('pt-BR')}</p>
                <p><strong>Apartamento:</strong> {record.resident.apartment}</p>
                {record.observations && <p><strong>Observações:</strong> {record.observations}</p>}
                {record.photos.length > 0 && (
                  <p><strong>Fotos:</strong> {record.photos.length} enviada(s)</p>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default CleaningRecords;

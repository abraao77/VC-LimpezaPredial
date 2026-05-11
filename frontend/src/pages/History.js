import React, { useState } from 'react';
import { cleaningRecordService } from '../services/api';
import './Pages.css';

const History = () => {
  const [records, setRecords] = useState([]);
  const [filters, setFilters] = useState({ status: '' });
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    fetchHistory();
  }, [filters]);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await cleaningRecordService.list({ ...filters });
      setRecords(response.data.records);
    } catch (error) {
      console.error('Erro ao buscar histórico:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>📚 Histórico de Limpezas</h1>
        <p>Histórico completo de todas as limpezas realizadas</p>
      </div>

      <div className="filters">
        <select 
          value={filters.status}
          onChange={(e) => setFilters({...filters, status: e.target.value})}
          className="filter-select"
        >
          <option value="">Todos os Status</option>
          <option value="concluído">Concluído</option>
          <option value="pendente">Pendente</option>
          <option value="atrasado">Atrasado</option>
          <option value="rejeitado">Rejeitado</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">Carregando...</div>
      ) : (
        <div className="history-list">
          {records.length === 0 ? (
            <div className="empty-state">
              <p>Nenhum registro encontrado</p>
            </div>
          ) : (
            records.map(record => (
              <div key={record._id} className="history-item card">
                <div className="history-header">
                  <h3>{record.resident.name}</h3>
                  <span className={`badge badge-${record.status === 'concluído' ? 'completed' : 'pending'}`}>
                    {record.status}
                  </span>
                </div>
                <div className="history-details">
                  <p><strong>Semana:</strong> {record.week}</p>
                  <p><strong>Apartamento:</strong> {record.resident.apartment}</p>
                  <p><strong>Data:</strong> {new Date(record.createdAt).toLocaleDateString('pt-BR')}</p>
                  <p><strong>Fotos:</strong> {record.photos.length}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default History;

import React, { useEffect, useState } from 'react';
import { FiBarChart2, FiAlertCircle, FiCheckCircle, FiClock } from 'react-icons/fi';
import { dashboardService } from '../services/api';
import useStore from '../store/store';
import './Dashboard.css';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useStore();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardService.getData();
      setData(response.data.data);
    } catch (error) {
      console.error('Erro ao buscar dados do dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <h1>Dashboard</h1>
        <div className="loading">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Bem-vindo, {user?.name}! 👋</h1>
        <p>Aqui você pode acompanhar as escalas de limpeza</p>
      </div>

      {/* Estatísticas */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon pending">
            <FiClock size={24} />
          </div>
          <div className="stat-content">
            <h3>Pendentes</h3>
            <p className="stat-value">{data?.stats?.pending || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon completed">
            <FiCheckCircle size={24} />
          </div>
          <div className="stat-content">
            <h3>Concluídas</h3>
            <p className="stat-value">{data?.stats?.completed || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon late">
            <FiAlertCircle size={24} />
          </div>
          <div className="stat-content">
            <h3>Atrasadas</h3>
            <p className="stat-value">{data?.stats?.late || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon info">
            <FiBarChart2 size={24} />
          </div>
          <div className="stat-content">
            <h3>Semana Atual</h3>
            <p className="stat-value">{data?.stats?.week?.completed}/{data?.stats?.week?.total}</p>
          </div>
        </div>
      </div>

      {/* Próximo Responsável */}
      {data?.nextResponsible && (
        <div className="card">
          <h2>📅 Próximo Responsável</h2>
          <div className="next-responsible">
            <div>
              <p><strong>Nome:</strong> {data.nextResponsible.resident.name}</p>
              <p><strong>Apartamento:</strong> {data.nextResponsible.resident.apartment}</p>
              <p><strong>Semana:</strong> {data.nextResponsible.week}</p>
              <p><strong>Áreas:</strong> {data.nextResponsible.areas.join(', ')}</p>
            </div>
            <div className="next-date">
              <p>Até:</p>
              <p className="date">{new Date(data.nextResponsible.endDate).toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
        </div>
      )}

      {/* Moradores Mais Ativos */}
      {data?.activeResidents && data.activeResidents.length > 0 && (
        <div className="card">
          <h2>⭐ Moradores Mais Ativos</h2>
          <div className="active-residents">
            {data.activeResidents.map((resident, index) => (
              <div key={resident._id} className="resident-item">
                <span className="rank">#{index + 1}</span>
                <span className="name">{resident.residentData?.[0]?.name || 'N/A'}</span>
                <span className="count">{resident.count} limpezas</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

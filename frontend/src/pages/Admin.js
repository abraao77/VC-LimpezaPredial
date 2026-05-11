import React, { useState, useEffect } from 'react';
import { adminService } from '../services/api';
import useStore from '../store/store';
import './Pages.css';

const Admin = () => {
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useStore();

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchResidents();
    }
  }, [user]);

  const fetchResidents = async () => {
    setLoading(true);
    try {
      const response = await adminService.listResidents();
      setResidents(response.data.residents);
    } catch (error) {
      console.error('Erro ao buscar moradores:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivate = async (residentId) => {
    try {
      await adminService.deactivateResident(residentId);
      fetchResidents();
    } catch (error) {
      console.error('Erro ao desativar morador:', error);
    }
  };

  const handleActivate = async (residentId) => {
    try {
      await adminService.activateResident(residentId);
      fetchResidents();
    } catch (error) {
      console.error('Erro ao ativar morador:', error);
    }
  };

  if (user?.role !== 'admin') {
    return <div className="page"><p>Acesso não autorizado</p></div>;
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>⚙️ Administração</h1>
        <p>Gerencie moradores e escalas do sistema</p>
      </div>

      <div className="admin-section">
        <h2>👥 Gerenciamento de Moradores</h2>

        {loading ? (
          <div className="loading">Carregando...</div>
        ) : (
          <div className="residents-table">
            {residents.length === 0 ? (
              <p>Nenhum morador encontrado</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Apartamento</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {residents.map(resident => (
                    <tr key={resident._id}>
                      <td>{resident.name}</td>
                      <td>{resident.email}</td>
                      <td>{resident.apartment}</td>
                      <td>
                        <span className={`badge ${resident.isActive ? 'badge-completed' : 'badge-rejected'}`}>
                          {resident.isActive ? 'Ativo' : 'Inativo'}
                        </span>
                      </td>
                      <td className="actions">
                        {resident.isActive ? (
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDeactivate(resident._id)}
                          >
                            Desativar
                          </button>
                        ) : (
                          <button 
                            className="btn btn-sm btn-secondary"
                            onClick={() => handleActivate(resident._id)}
                          >
                            Ativar
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;

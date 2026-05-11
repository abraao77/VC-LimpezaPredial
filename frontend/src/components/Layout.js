import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiCalendar,
  FiClipboard,
  FiClock,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiMoon,
  FiSun
} from 'react-icons/fi';
import useStore from '../store/store';
import './Layout.css';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout, darkMode, toggleDarkMode } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: FiHome, roles: ['morador', 'admin'] },
    { path: '/scale', label: 'Escala', icon: FiCalendar, roles: ['morador', 'admin'] },
    { path: '/cleaning-records', label: 'Registros', icon: FiClipboard, roles: ['morador', 'admin'] },
    { path: '/history', label: 'Histórico', icon: FiClock, roles: ['morador', 'admin'] },
    { path: '/admin', label: 'Administração', icon: FiSettings, roles: ['admin'] }
  ];

  const visibleMenuItems = menuItems.filter(item => 
    !item.roles || item.roles.includes(user?.role)
  );

  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <button 
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          <div className="header-logo">
            <h1>🏢 Limpeza Predial</h1>
          </div>

          <div className="header-actions">
            <button 
              className="theme-toggle"
              onClick={toggleDarkMode}
              title={darkMode ? 'Modo Claro' : 'Modo Escuro'}
            >
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            <div className="user-menu">
              <span className="user-name">{user?.name}</span>
              <button 
                className="logout-btn"
                onClick={handleLogout}
                title="Sair"
              >
                <FiLogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="layout-container">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <nav className="nav">
            {visibleMenuItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {children}
        </main>
      </div>

      {/* Overlay para mobile */}
      {sidebarOpen && (
        <div 
          className="overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;

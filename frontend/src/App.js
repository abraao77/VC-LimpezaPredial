import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';
import useStore from './store/store';
import { authService } from './services/api';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Scale from './pages/Scale';
import CleaningRecords from './pages/CleaningRecords';
import History from './pages/History';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';

// Components
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  const { setUser, setToken, isLoggedIn, darkMode } = useStore();

  useEffect(() => {
    // Verificar token ao carregar a página
    const token = localStorage.getItem('token');
    if (token) {
      setToken(token);
      authService.verify()
        .then(response => {
          setUser(response.data.resident);
        })
        .catch(() => {
          localStorage.removeItem('token');
          setToken(null);
        });
    }
  }, [setUser, setToken]);

  useEffect(() => {
    // Aplicar modo escuro
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <Router>
      <Routes>
        {/* Públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protegidas */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/scale" element={<Scale />} />
          <Route path="/cleaning-records" element={<CleaningRecords />} />
          <Route path="/history" element={<History />} />
          <Route path="/admin/*" element={<Admin />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;

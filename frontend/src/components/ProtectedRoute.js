import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useStore from '../store/store';
import Layout from './Layout';

const ProtectedRoute = () => {
  const { isLoggedIn, token } = useStore();

  if (!isLoggedIn && !token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

export default ProtectedRoute;

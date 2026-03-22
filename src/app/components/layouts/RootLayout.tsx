import { Outlet, useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { useEffect } from 'react';
import Sidebar from '../navigation/Sidebar';

export default function RootLayout() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

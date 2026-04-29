import { Navigate, Outlet } from 'react-router';
import { useAuth, UserRole } from '../../contexts/AuthContext';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();

  // Si no está autenticado, el RootLayout se encargará de redirigir al /,
  // pero por si acaso o si se monta directamente, prevenimos el acceso.
  if (!isAuthenticated || !user) {
    return <Navigate to="/" replace />;
  }

  // Si se pasaron roles permitidos y el rol del usuario no está, redirigir al dashboard
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // Si pasa las verificaciones, renderizar los componentes hijos (rutas anidadas)
  return <Outlet />;
}

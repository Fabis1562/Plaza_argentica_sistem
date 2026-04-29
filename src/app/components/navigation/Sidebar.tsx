import { Link, useLocation } from 'react-router';
import { useAuth, UserRole } from '../../contexts/AuthContext';
import {
  LayoutDashboard,
  Calendar,
  Users,
  Stethoscope,
  FileText,
  DollarSign,
  Building,
  UserCog,
  Wrench,
  Shield,
  Megaphone,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut
} from 'lucide-react';
import { cn } from '../ui/utils';

interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['paciente', 'medico', 'recepcionista', 'admin'] },
  { name: 'Citas', path: '/appointments', icon: Calendar, roles: ['paciente', 'medico', 'recepcionista', 'admin'] },
  { name: 'Pacientes', path: '/patients', icon: Users, roles: ['medico', 'recepcionista', 'admin'] },
  { name: 'Consulta', path: '/consultation/1', icon: Stethoscope, roles: ['medico', 'admin'] },
  { name: 'Recetas', path: '/prescriptions', icon: FileText, roles: ['medico', 'paciente', 'admin'] },
  { name: 'Finanzas', path: '/financial', icon: DollarSign, roles: ['recepcionista', 'admin'] },
  { name: 'Inquilinos', path: '/tenants', icon: Building, roles: ['admin'] },
  { name: 'RRHH', path: '/hr', icon: UserCog, roles: ['admin'] },
  { name: 'Mantenimiento', path: '/maintenance', icon: Wrench, roles: ['admin'] },
  { name: 'Seguridad', path: '/security', icon: Shield, roles: ['admin'] },
  { name: 'Comunicación', path: '/communication', icon: Megaphone, roles: ['admin'] },
  { name: 'Reportes', path: '/reports', icon: BarChart3, roles: ['medico', 'admin'] },
  { name: 'Administración', path: '/administration', icon: Settings, roles: ['admin'] },
  { name: 'Ayuda', path: '/help', icon: HelpCircle, roles: ['paciente', 'medico', 'recepcionista', 'admin'] },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const filteredNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col print:hidden">
      <div className="p-6 border-b border-gray-200">
        <h1 className="font-bold text-xl text-blue-600">Torre Argentica </h1>
        <p className="text-xs text-gray-500 mt-1">Sistema de Gestión Integral v2.0</p>
      </div>

      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="font-semibold text-blue-600">{user.name.charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{user.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user.role}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        {filteredNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path ||
            (item.path !== '/dashboard' && location.pathname.startsWith(item.path));

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all shadow-sm",
                isActive
                  ? "bg-blue-600 text-white font-semibold"
                  : "text-gray-700 bg-white hover:bg-blue-50 hover:text-blue-700 border border-transparent hover:border-blue-100"
              )}
            >
              <Icon className="w-6 h-6" />
              <span className="text-base font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center gap-4 px-4 py-3 rounded-xl w-full text-red-600 hover:bg-red-50 hover:text-red-700 transition-all font-medium border border-transparent hover:border-red-100 shadow-sm"
        >
          <LogOut className="w-6 h-6" />
          <span className="text-base">Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}

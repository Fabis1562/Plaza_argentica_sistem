import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  Users, 
  TrendingUp,
  AlertCircle,
  FileText,
  MessageSquare,
  Activity,
  UserCheck
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router';

const mockChartData = [
  { day: 'Lun', value: 12 },
  { day: 'Mar', value: 15 },
  { day: 'Mié', value: 10 },
  { day: 'Jue', value: 18 },
  { day: 'Vie', value: 14 },
  { day: 'Sáb', value: 8 },
  { day: 'Dom', value: 5 },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Bienvenido, {user.name}
        </h1>
        <p className="text-gray-500 mt-1">
          {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Role-based Dashboard Views */}
      {user.role === 'paciente' && <PatientDashboard navigate={navigate} />}
      {user.role === 'medico' && <DoctorDashboard navigate={navigate} />}
      {user.role === 'recepcionista' && <ReceptionistDashboard navigate={navigate} />}
      {user.role === 'admin' && <AdminDashboard navigate={navigate} />}
    </div>
  );
}

function PatientDashboard({ navigate }: { navigate: any }) {
  return (
    <div className="space-y-8">
      {/* Acciones Principales (Moved from Floating to prominent top section) */}
      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">¿Qué necesitas hacer hoy?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Button 
            className="h-20 sm:h-24 text-lg rounded-2xl shadow-md hover:shadow-lg transition-all" 
            onClick={() => navigate('/appointments')}
          >
            <Calendar className="w-8 h-8 mr-3" />
            Agendar Nueva Cita
          </Button>
          <Button 
            variant="outline" 
            className="h-20 sm:h-24 text-lg rounded-2xl shadow-sm hover:shadow-md transition-all border-blue-200 hover:bg-blue-50 hover:text-blue-700" 
            onClick={() => navigate('/prescriptions')}
          >
            <FileText className="w-8 h-8 mr-3 text-blue-600" />
            Ver mis Recetas Médicas
          </Button>
          <Button 
            variant="outline" 
            className="h-20 sm:h-24 text-lg rounded-2xl shadow-sm hover:shadow-md transition-all border-blue-200 hover:bg-blue-50 hover:text-blue-700" 
            onClick={() => navigate('/communication')}
          >
            <MessageSquare className="w-8 h-8 mr-3 text-blue-600" />
            Enviar Mensaje al Doctor
          </Button>
        </div>
      </section>

      {/* Quick Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2 border-transparent hover:border-blue-100 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-base sm:text-lg font-semibold text-gray-700">Mi Próxima Cita</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <Calendar className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">Dr. Carlos Martínez</p>
                <p className="text-base text-blue-700 font-medium">20 Mar 2026, 10:00 AM</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-transparent hover:border-green-100 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-base sm:text-lg font-semibold text-gray-700">Última Consulta</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <FileText className="w-7 h-7 text-green-600" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">Consulta General</p>
                <p className="text-base text-gray-600">15 Mar 2026</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-transparent hover:border-orange-100 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-base sm:text-lg font-semibold text-gray-700">Pagos Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                <DollarSign className="w-7 h-7 text-orange-600" />
              </div>
              <div>
                <p className="font-bold text-3xl text-gray-900">$850</p>
                <p className="text-base text-orange-700 font-medium">1 factura por pagar</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Historial de Citas Pasadas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { date: '15 Mar 2026', doctor: 'Dr. Carlos Martínez', type: 'Consulta General', status: 'completed' },
              { date: '10 Mar 2026', doctor: 'Dra. Ana López', type: 'Cardiología', status: 'completed' },
              { date: '5 Mar 2026', doctor: 'Dr. Carlos Martínez', type: 'Seguimiento', status: 'completed' },
            ].map((apt, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors cursor-default">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                    <Calendar className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">{apt.doctor}</p>
                    <p className="text-base text-gray-700">{apt.type} - <span className="font-medium text-gray-900">{apt.date}</span></p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300 px-3 py-1 text-sm font-semibold">
                  Completada
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function DoctorDashboard({ navigate }: { navigate: any }) {
  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Citas Hoy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">8</p>
            <p className="text-sm text-gray-600 mt-1">6 confirmadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pacientes en Espera</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">3</p>
            <p className="text-sm text-gray-600 mt-1">Tiempo prom: 12 min</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Ingresos Hoy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">$4,200</p>
            <p className="text-sm text-gray-600 mt-1">5 consultas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">5</p>
            <p className="text-sm text-gray-600 mt-1">Expedientes</p>
          </CardContent>
        </Card>
      </div>

      {/* Timeline de Citas */}
      <Card>
        <CardHeader>
          <CardTitle>Agenda del Día</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { time: '09:00', patient: 'Juan Pérez', type: 'Consulta General', status: 'completed' },
              { time: '09:30', patient: 'María García', type: 'Seguimiento', status: 'completed' },
              { time: '10:00', patient: 'Carlos López', type: 'Primera vez', status: 'waiting' },
              { time: '10:30', patient: 'Ana Martínez', type: 'Control', status: 'waiting' },
              { time: '11:00', patient: 'Roberto Sánchez', type: 'Consulta General', status: 'confirmed' },
              { time: '11:30', patient: 'Laura Fernández', type: 'Seguimiento', status: 'confirmed' },
            ].map((apt, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="text-center min-w-[60px]">
                  <p className="font-semibold text-sm">{apt.time}</p>
                </div>
                <div className="flex-1">
                  <p className="font-medium">{apt.patient}</p>
                  <p className="text-sm text-gray-600">{apt.type}</p>
                </div>
                <Badge 
                  variant="outline"
                  className={
                    apt.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                    apt.status === 'waiting' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                    'bg-blue-50 text-blue-700 border-blue-200'
                  }
                >
                  {apt.status === 'completed' ? 'Completada' :
                   apt.status === 'waiting' ? 'En espera' : 'Confirmada'}
                </Badge>
                {apt.status === 'waiting' && (
                  <Button size="sm" onClick={() => navigate('/consultation/1')}>Iniciar Consulta</Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alertas */}
      <Card>
        <CardHeader>
          <CardTitle>Alertas y Notificaciones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="font-medium text-red-900">3 expedientes pendientes de completar</p>
                <p className="text-sm text-red-700">Pacientes del 15 de marzo</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900">2 resultados de laboratorio disponibles</p>
                <p className="text-sm text-blue-700">Revisar antes de la próxima consulta</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ReceptionistDashboard({ navigate }: { navigate: any }) {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Citas Confirmadas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">24</p>
            <p className="text-sm text-gray-600 mt-1">De 30 programadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pacientes Llegados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">8</p>
            <p className="text-sm text-gray-600 mt-1">3 en espera</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pagos Procesados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">$12,500</p>
            <p className="text-sm text-gray-600 mt-1">15 transacciones</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pendientes de Pago</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">5</p>
            <p className="text-sm text-gray-600 mt-1">$3,750 total</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Search */}
      <Card>
        <CardHeader>
          <CardTitle>Búsqueda Rápida de Pacientes</CardTitle>
        </CardHeader>
        <CardContent>
          <input
            type="text"
            placeholder="Buscar por nombre, ID o teléfono..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </CardContent>
      </Card>

      {/* Real-time Arrivals */}
      <Card>
        <CardHeader>
          <CardTitle>Llegadas en Tiempo Real</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { time: '10:15', patient: 'Carlos López', doctor: 'Dr. Martínez', status: 'waiting' },
              { time: '10:05', patient: 'Ana Martínez', doctor: 'Dra. López', status: 'in-consultation' },
              { time: '09:50', patient: 'Roberto Sánchez', doctor: 'Dr. Martínez', status: 'completed' },
            ].map((arrival, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-center min-w-[50px]">
                    <p className="text-sm font-medium">{arrival.time}</p>
                  </div>
                  <div>
                    <p className="font-medium">{arrival.patient}</p>
                    <p className="text-sm text-gray-600">{arrival.doctor}</p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={
                    arrival.status === 'waiting' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                    arrival.status === 'in-consultation' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    'bg-gray-100 text-gray-700'
                  }
                >
                  {arrival.status === 'waiting' ? 'En espera' :
                   arrival.status === 'in-consultation' ? 'En consulta' : 'Completada'}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Queue */}
      <Card>
        <CardHeader>
          <CardTitle>Cola de Pagos por Procesar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { patient: 'Laura Fernández', amount: 850, service: 'Consulta General' },
              { patient: 'Miguel Ángel Torres', amount: 1200, service: 'Estudios de Laboratorio' },
            ].map((payment, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{payment.patient}</p>
                  <p className="text-sm text-gray-600">{payment.service}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-lg">${payment.amount}</p>
                  <Button size="sm" className="mt-1" onClick={() => navigate('/financial')}>Procesar</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AdminDashboard({ navigate }: { navigate: any }) {
  return (
    <div className="space-y-6">
      {/* Global KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Ocupación de Locales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">85%</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm">+5% vs mes anterior</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Leads WhatsApp (Locales)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">42</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm">+12 esta semana</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Actividad Médica Global</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">128</p>
            <div className="flex items-center gap-1 text-gray-600 mt-1">
              <FileText className="w-4 h-4" />
              <p className="text-sm">Consultas completadas hoy</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Recetas Emitidas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">315</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm">+18% vs semana pasada</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Tendencia de Citas (7 días)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ingresos por Día (7 días)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Alertas de Morosidad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { tenant: 'Consultorio 102 - Torre A', days: 15, amount: 12500 },
                { tenant: 'Consultorio 305 - Torre B', days: 5, amount: 15800 },
                { tenant: 'Local 203 - Laboratorio Clínico', days: 45, amount: 25000 },
              ].map((alert, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-medium text-red-900">{alert.tenant}</p>
                    <p className="text-sm text-red-700">{alert.days} días de mora</p>
                  </div>
                  <p className="font-semibold text-red-600">${alert.amount.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Accesos Directos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/tenants')}>
                <Users className="w-6 h-6" />
                <span className="text-sm">Inquilinos</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/financial')}>
                <DollarSign className="w-6 h-6" />
                <span className="text-sm">Finanzas</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/reports')}>
                <Activity className="w-6 h-6" />
                <span className="text-sm">Reportes</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => navigate('/hr')}>
                <UserCheck className="w-6 h-6" />
                <span className="text-sm">RRHH</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

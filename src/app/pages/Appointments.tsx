import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Calendar as CalendarIcon, Search, Plus, ChevronLeft, ChevronRight, Clock, User, Phone } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useNavigate } from 'react-router';

const appointmentColors = {
  available: 'bg-green-100 border-green-300 text-green-800',
  scheduled: 'bg-blue-100 border-blue-300 text-blue-800',
  confirmed: 'bg-orange-100 border-orange-300 text-orange-800',
  waiting: 'bg-yellow-100 border-yellow-300 text-yellow-800',
  inProgress: 'bg-red-100 border-red-300 text-red-800',
  completed: 'bg-gray-100 border-gray-300 text-gray-800',
  cancelled: 'bg-black/10 border-black/20 text-black/60',
};

const mockAppointments = [
  { id: 1, time: '09:00', patient: 'Juan Pérez', doctor: 'Dr. Martínez', status: 'completed', phone: '555-0101', date: '2026-03-18' },
  { id: 2, time: '09:30', patient: 'María García', doctor: 'Dr. Martínez', status: 'completed', phone: '555-0102', date: '2026-03-18' },
  { id: 3, time: '10:00', patient: 'Carlos López', doctor: 'Dr. Martínez', status: 'waiting', phone: '555-0103', date: '2026-03-18' },
  { id: 4, time: '10:30', patient: 'Ana Martínez', doctor: 'Dr. Martínez', status: 'confirmed', phone: '555-0104', date: '2026-03-18' },
  { id: 5, time: '11:00', patient: 'Roberto Sánchez', doctor: 'Dra. López', status: 'scheduled', phone: '555-0105', date: '2026-03-18' },
  { id: 6, time: '11:30', patient: 'Laura Fernández', doctor: 'Dra. López', status: 'scheduled', phone: '555-0106', date: '2026-03-18' },
  { id: 7, time: '12:00', patient: '', doctor: 'Dr. Martínez', status: 'available', phone: '', date: '2026-03-18' },
  { id: 8, time: '14:00', patient: 'Miguel Torres', doctor: 'Dr. Martínez', status: 'cancelled', phone: '555-0107', date: '2026-03-18' },
];

export default function Appointments() {
  const { user } = useAuth();
  const isPatient = user?.role === 'paciente';
  const navigate = useNavigate();

  const [view, setView] = useState<'day' | 'week' | 'month'>('day');
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [showNewAppointment, setShowNewAppointment] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isMedico = user?.role === 'medico';

  // Filtrar citas según el rol
  const displayAppointments = mockAppointments.filter(apt => {
    if (isPatient) return apt.patient === user?.name;
    if (isMedico) {
      // Match doctor's name from mock (e.g. 'Martínez') with user.name ('Dr. Carlos Martínez')
      const lastName = apt.doctor.replace('Dr. ', '').replace('Dra. ', '');
      return user?.name.includes(lastName);
    }
    return true; // Recepcionista y Admin ven todo
  });

  const getStatusActions = (status: string) => {
    if (isPatient) return null; // Pacientes no procesan citas
    
    switch (status) {
      case 'scheduled':
        return (
          <div className="flex gap-2">
            <Button size="sm" variant="outline">Confirmar</Button>
            <Button size="sm" variant="outline">Cancelar</Button>
            <Button size="sm" variant="outline">Reagendar</Button>
          </div>
        );
      case 'confirmed':
        return (
          <div className="flex gap-2">
            <Button size="sm">Registrar Llegada</Button>
            <Button size="sm" variant="outline">Llamar Paciente</Button>
          </div>
        );
      case 'waiting':
        return (
          <div className="flex gap-2">
            <Button size="sm" onClick={() => navigate('/consultation/1')}>Iniciar Consulta</Button>
          </div>
        );
      case 'inProgress':
        return (
          <div className="flex gap-2">
            <Button size="sm">Finalizar</Button>
            <Button size="sm" variant="outline">Agregar Nota</Button>
          </div>
        );
      case 'completed':
        return (
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => navigate('/prescriptions')}>Ver Receta</Button>
            <Button size="sm" variant="outline" onClick={() => navigate('/financial')}>Facturar</Button>
            <Button size="sm" variant="outline">Seguimiento</Button>
          </div>
        );
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const labels: Record<string, string> = {
      available: 'Disponible',
      scheduled: 'Programada',
      confirmed: 'Confirmada',
      waiting: 'En Espera',
      inProgress: 'En Consulta',
      completed: 'Completada',
      cancelled: 'Cancelada',
    };
    return labels[status] || status;
  };

  // VISTA PARA PACIENTES
  if (isPatient) {
    return (
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mis Citas</h1>
            <p className="text-gray-500 mt-1">Revisa tus citas programadas y tu historial médico</p>
          </div>
          <Button onClick={() => setShowNewAppointment(true)} className="h-12 px-6 text-base rounded-full shadow-md hover:shadow-lg transition-all">
            <Plus className="w-5 h-5 mr-2" />
            Agendar Nueva Cita
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Historial de Citas</CardTitle>
          </CardHeader>
          <CardContent>
            {displayAppointments.length > 0 ? (
              <div className="space-y-4">
                {displayAppointments.map(apt => (
                  <div key={apt.id} className="border border-gray-200 rounded-xl p-5 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                          <Clock className="w-7 h-7 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-bold text-lg text-gray-900">{apt.doctor}</p>
                          <p className="text-gray-600 font-medium">{apt.date} a las {apt.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={`px-3 py-1 text-sm ${appointmentColors[apt.status as keyof typeof appointmentColors]}`}>
                          {getStatusBadge(apt.status)}
                        </Badge>
                        <Button variant="outline" size="sm" onClick={() => setSelectedAppointment(apt)}>
                          Ver Detalle
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 text-lg">No tienes citas registradas.</p>
                <Button variant="link" onClick={() => setShowNewAppointment(true)}>Agendar tu primera cita</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Modal Nueva Cita (Paciente) */}
        <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Agendar Nueva Cita</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <Label>Especialidad</Label>
                <Select>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Seleccionar especialidad" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">Medicina General</SelectItem>
                    <SelectItem value="dental">Odontología</SelectItem>
                    <SelectItem value="cardio">Cardiología</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Fecha Preferida</Label>
                <Input type="date" className="mt-1" />
              </div>
              <div>
                <Label>Motivo de Consulta</Label>
                <Input placeholder="Describe brevemente el motivo de tu visita..." className="mt-1" />
              </div>
              <Button className="w-full mt-4" onClick={() => setShowNewAppointment(false)}>Solicitar Cita</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Modal Detalle Paciente */}
        <Dialog open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Detalle de tu Cita</DialogTitle>
            </DialogHeader>
            {selectedAppointment && (
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Médico</p>
                  <p className="font-semibold text-lg">{selectedAppointment.doctor}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Fecha</p>
                    <p className="font-semibold">{selectedAppointment.date}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Hora</p>
                    <p className="font-semibold">{selectedAppointment.time}</p>
                  </div>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-center">
                  <p className="text-sm text-blue-800 font-medium">Estado de la Cita</p>
                  <p className="text-lg font-bold text-blue-900">{getStatusBadge(selectedAppointment.status)}</p>
                </div>
                {(selectedAppointment.status === 'scheduled' || selectedAppointment.status === 'confirmed') && (
                  <Button variant="destructive" className="w-full" onClick={() => setSelectedAppointment(null)}>
                    Cancelar mi Cita
                  </Button>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // VISTA PARA MEDICOS, RECEPCION Y ADMIN (CALENDARIO COMPLETO)
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isMedico ? 'Mi Agenda' : 'Gestión de Citas'}
          </h1>
          <p className="text-gray-500 mt-1">
            {isMedico ? 'Tus consultas programadas' : 'Sistema unificado de calendario y agenda'}
          </p>
        </div>
        <Button onClick={() => setShowNewAppointment(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Cita
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por paciente, fecha o médico..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant={view === 'day' ? 'default' : 'outline'} onClick={() => setView('day')}>Día</Button>
              <Button variant={view === 'week' ? 'default' : 'outline'} onClick={() => setView('week')}>Semana</Button>
              <Button variant={view === 'month' ? 'default' : 'outline'} onClick={() => setView('month')}>Mes</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Calendario - Miércoles 18 Mar 2026</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm"><ChevronLeft className="w-4 h-4" /></Button>
                  <Button variant="outline" size="sm">Hoy</Button>
                  <Button variant="outline" size="sm"><ChevronRight className="w-4 h-4" /></Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {displayAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    onClick={() => apt.patient && setSelectedAppointment(apt)}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                      appointmentColors[apt.status as keyof typeof appointmentColors]
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-center min-w-[60px]">
                          <p className="font-bold">{apt.time}</p>
                        </div>
                        <div className="h-12 w-px bg-current opacity-20"></div>
                        <div>
                          <p className="font-semibold">{apt.patient || 'Disponible'}</p>
                          <p className="text-sm opacity-75">{apt.doctor}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-white/50">{getStatusBadge(apt.status)}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-sm">Navegación Rápida</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-600 mb-2">
                  <div>L</div><div>M</div><div>M</div><div>J</div><div>V</div><div>S</div><div>D</div>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 31 }, (_, i) => (
                    <button key={i} className={`aspect-square text-xs rounded hover:bg-blue-50 ${i + 1 === 18 ? 'bg-blue-500 text-white' : 'text-gray-700'}`}>
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm">Leyenda de Estados</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-green-500"></div><span className="text-sm">Disponible</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-blue-500"></div><span className="text-sm">Programada</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-orange-500"></div><span className="text-sm">Confirmada</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-yellow-500"></div><span className="text-sm">En Espera</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-red-500"></div><span className="text-sm">En Consulta</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-gray-500"></div><span className="text-sm">Completada</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-black"></div><span className="text-sm">Cancelada</span></div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>Detalle de Cita</DialogTitle></DialogHeader>
          {selectedAppointment && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-gray-600">Paciente</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <User className="w-4 h-4 text-gray-400" />
                    <p className="font-medium">{selectedAppointment.patient}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Teléfono</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <p className="font-medium">{selectedAppointment.phone}</p>
                  </div>
                </div>
                <div><Label className="text-sm text-gray-600">Médico</Label><p className="font-medium mt-1">{selectedAppointment.doctor}</p></div>
                <div>
                  <Label className="text-sm text-gray-600">Horario</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <p className="font-medium">{selectedAppointment.time}</p>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-600">Estado</Label>
                <div className="mt-1"><Badge className="bg-blue-100 text-blue-800">{getStatusBadge(selectedAppointment.status)}</Badge></div>
              </div>

              <div className="pt-4 border-t">
                <Label className="text-sm text-gray-600 mb-2 block">Acciones Disponibles</Label>
                {getStatusActions(selectedAppointment.status)}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showNewAppointment} onOpenChange={setShowNewAppointment}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>Nueva Cita</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="patient">Paciente</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Seleccionar paciente" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Juan Pérez</SelectItem>
                    <SelectItem value="2">María García</SelectItem>
                    <SelectItem value="3">Carlos López</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="doctor">Médico</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Seleccionar médico" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Dr. Carlos Martínez</SelectItem>
                    <SelectItem value="2">Dra. Ana López</SelectItem>
                    <SelectItem value="3">Dr. Roberto García</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label htmlFor="date">Fecha</Label><Input type="date" id="date" className="mt-1" /></div>
              <div>
                <Label htmlFor="time">Hora</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Seleccionar hora" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">09:00 AM</SelectItem>
                    <SelectItem value="09:30">09:30 AM</SelectItem>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="reason">Motivo de Consulta</Label>
              <Input id="reason" placeholder="Ej: Consulta general" className="mt-1" />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowNewAppointment(false)}>Cancelar</Button>
              <Button onClick={() => setShowNewAppointment(false)}>Crear Cita</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

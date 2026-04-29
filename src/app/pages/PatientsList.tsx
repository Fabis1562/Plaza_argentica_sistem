import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Search, UserPlus, Filter, Phone, Mail, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';

// Mock data for Patients
const mockPatients = [
  { id: '1', name: 'Juan Pérez García', age: 45, phone: '555-0101', email: 'juan.perez@email.com', lastVisit: '10 Mar 2026', nextVisit: '18 Mar 2026', status: 'active', doctor: 'Dr. Carlos Martínez' },
  { id: '2', name: 'María García López', age: 34, phone: '555-0102', email: 'mgarcia@email.com', lastVisit: '15 Feb 2026', nextVisit: '20 Mar 2026', status: 'active', doctor: 'Dr. Carlos Martínez' },
  { id: '3', name: 'Carlos López', age: 60, phone: '555-0103', email: 'clopez@email.com', lastVisit: '01 Mar 2026', nextVisit: '18 Mar 2026', status: 'chronic', doctor: 'Dr. Carlos Martínez' },
  { id: '4', name: 'Ana Martínez', age: 28, phone: '555-0104', email: 'ana.m@email.com', lastVisit: '12 Jan 2026', nextVisit: '18 Mar 2026', status: 'active', doctor: 'Dra. López' },
  { id: '5', name: 'Roberto Sánchez', age: 52, phone: '555-0105', email: 'roberto.s@email.com', lastVisit: '05 Mar 2026', nextVisit: '18 Mar 2026', status: 'inactive', doctor: 'Dr. Carlos Martínez' },
];

export default function PatientsList() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isMedico = user?.role === 'medico';

  const [searchQuery, setSearchQuery] = useState('');

  // En un entorno real, isMedico traería solo sus pacientes del backend.
  // Aquí filtramos el mock si es doctor, asumiendo su apellido para la demo.
  const displayPatients = mockPatients.filter(p => {
    let matchesRole = true;
    if (isMedico) {
      const lastName = p.doctor.replace('Dr. ', '').replace('Dra. ', '');
      matchesRole = user?.name.includes(lastName) || false;
    }
    
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.phone.includes(searchQuery) || 
                          p.email.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesRole && matchesSearch;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isMedico ? 'Mis Pacientes' : 'Directorio de Pacientes'}
          </h1>
          <p className="text-gray-500 mt-1">
            {isMedico ? 'Gestiona los expedientes de tus pacientes asignados' : 'Gestión central de expedientes médicos y registros'}
          </p>
        </div>
        <Button className="shrink-0 shadow-sm" onClick={() => navigate('/patient/new')}>
          <UserPlus className="w-4 h-4 mr-2" />
          Registrar Paciente
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por nombre, correo o teléfono..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="shrink-0 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Patient Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayPatients.map(patient => (
          <Card key={patient.id} className="hover:shadow-lg transition-shadow border-gray-200 overflow-hidden flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-lg font-bold text-blue-600 shrink-0">
                    {patient.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 leading-tight">{patient.name}</h3>
                    <p className="text-sm text-gray-500">{patient.age} años • ID: PAC-00{patient.id}</p>
                  </div>
                </div>
                <Badge 
                  variant="outline" 
                  className={
                    patient.status === 'active' ? 'bg-green-50 text-green-700 border-green-200' :
                    patient.status === 'chronic' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                    'bg-gray-50 text-gray-700 border-gray-200'
                  }
                >
                  {patient.status === 'active' ? 'Activo' : patient.status === 'chronic' ? 'Crónico' : 'Inactivo'}
                </Badge>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {patient.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="truncate">{patient.email}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-gray-500 mb-0.5">Última Visita</p>
                  <p className="font-medium text-gray-900">{patient.lastVisit}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-0.5">Próxima Visita</p>
                  <p className="font-medium text-gray-900">{patient.nextVisit || 'No programada'}</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 border-t p-3">
              <Button 
                variant="ghost" 
                className="w-full text-blue-600 hover:text-blue-800 hover:bg-blue-50 font-medium justify-between group"
                onClick={() => navigate(`/patient/${patient.id}`)}
              >
                Abrir Expediente
                <ChevronRight className="w-4 h-4 text-blue-400 group-hover:text-blue-600 transition-colors" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {displayPatients.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">No se encontraron pacientes que coincidan con la búsqueda.</p>
        </div>
      )}
    </div>
  );
}

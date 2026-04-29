import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  MessageCircle,
  FileText,
  Activity,
  DollarSign,
  Paperclip,
  AlertTriangle,
  Clock,
  MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router';

const patientData = {
  id: 'PAC-001',
  name: 'Juan Pérez García',
  age: 45,
  photo: null,
  phone: '555-0101',
  email: 'juan.perez@email.com',
  address: 'Calle Principal 123, Buenos Aires',
  bloodType: 'O+',
  allergies: ['Penicilina', 'Polen'],
  status: 'active',
};

const tabPermissions = {
  paciente: ['perfil', 'citas', 'recetas', 'estudios', 'pagos', 'documentos'],
  medico: ['perfil', 'citas', 'expediente', 'diagnosticos', 'recetas', 'estudios', 'pagos', 'documentos'],
  recepcionista: ['perfil', 'citas', 'pagos', 'documentos'],
  admin: ['perfil', 'citas', 'expediente', 'diagnosticos', 'recetas', 'estudios', 'pagos', 'documentos'],
};

export default function PatientRecord() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('perfil');
  const navigate = useNavigate();

  if (!user) return null;

  const allowedTabs = tabPermissions[user.role];

  return (
    <div className="p-6 space-y-6">
      {/* Patient Header - Always Visible */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600">
              {patientData.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{patientData.name}</h1>
                  <p className="text-gray-600">{patientData.age} años • ID: {patientData.id}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Activo
                    </Badge>
                    {patientData.allergies.length > 0 && (
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        Alergias
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    <Phone className="w-4 h-4 mr-2" />
                    {patientData.phone}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp
                  </Button>
                </div>
              </div>

              <div className="flex gap-4 mt-4">
                <Button onClick={() => navigate('/appointments')}>
                  <Calendar className="w-4 h-4 mr-2" />
                  Nueva Cita
                </Button>
                <Button variant="outline" onClick={() => navigate('/communication')}>
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Mensaje
                </Button>
                <Button variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  Historial Completo
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-8 gap-1">
          {allowedTabs.includes('perfil') && <TabsTrigger value="perfil">Perfil</TabsTrigger>}
          {allowedTabs.includes('citas') && <TabsTrigger value="citas">Citas</TabsTrigger>}
          {allowedTabs.includes('expediente') && <TabsTrigger value="expediente">Expediente</TabsTrigger>}
          {allowedTabs.includes('diagnosticos') && <TabsTrigger value="diagnosticos">Diagnósticos</TabsTrigger>}
          {allowedTabs.includes('recetas') && <TabsTrigger value="recetas">Recetas</TabsTrigger>}
          {allowedTabs.includes('estudios') && <TabsTrigger value="estudios">Estudios</TabsTrigger>}
          {allowedTabs.includes('pagos') && <TabsTrigger value="pagos">Pagos</TabsTrigger>}
          {allowedTabs.includes('documentos') && <TabsTrigger value="documentos">Documentos</TabsTrigger>}
        </TabsList>

        <TabsContent value="perfil" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Información Personal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Nombre Completo</p>
                    <p className="font-medium">{patientData.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Teléfono</p>
                    <p className="font-medium">{patientData.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{patientData.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Dirección</p>
                    <p className="font-medium">{patientData.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información Médica</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Tipo de Sangre</p>
                  <p className="font-medium text-lg">{patientData.bloodType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Alergias</p>
                  <div className="flex gap-2 mt-1">
                    {patientData.allergies.map((allergy, idx) => (
                      <Badge key={idx} variant="outline" className="bg-red-50 text-red-700 border-red-200">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Edad</p>
                  <p className="font-medium">{patientData.age} años</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="citas" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Citas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: '18 Mar 2026', time: '10:00', doctor: 'Dr. Carlos Martínez', type: 'Consulta General', status: 'Programada' },
                  { date: '15 Mar 2026', time: '09:00', doctor: 'Dr. Carlos Martínez', type: 'Consulta General', status: 'Completada' },
                  { date: '10 Mar 2026', time: '11:00', doctor: 'Dra. Ana López', type: 'Cardiología', status: 'Completada' },
                  { date: '5 Mar 2026', time: '14:00', doctor: 'Dr. Carlos Martínez', type: 'Seguimiento', status: 'Completada' },
                ].map((apt, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{apt.doctor}</p>
                        <p className="text-sm text-gray-600">{apt.type}</p>
                        <p className="text-sm text-gray-500">{apt.date} • {apt.time}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className={
                      apt.status === 'Completada' ? 'bg-green-50 text-green-700 border-green-200' :
                      'bg-blue-50 text-blue-700 border-blue-200'
                    }>
                      {apt.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expediente" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Expediente Médico</CardTitle>
              {(user.role === 'medico' || user.role === 'admin') && (
                <Button onClick={() => navigate('/consultation/1')}>
                  <FileText className="w-4 h-4 mr-2" />
                  Nuevo Registro
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200"></div>
                <div className="space-y-6">
                  {[
                    { date: '15 Mar 2026', doctor: 'Dr. Carlos Martínez', type: 'Consulta', diagnosis: 'Gripe común', notes: 'Paciente presenta síntomas de gripe. Se prescribe tratamiento.' },
                    { date: '10 Mar 2026', doctor: 'Dra. Ana López', type: 'Estudio', diagnosis: 'Electrocardiograma normal', notes: 'Resultados dentro de parámetros normales.' },
                    { date: '5 Mar 2026', doctor: 'Dr. Carlos Martínez', type: 'Consulta', diagnosis: 'Hipertensión controlada', notes: 'Seguimiento de tratamiento antihipertensivo.' },
                  ].map((entry, idx) => (
                    <div key={idx} className="relative pl-12">
                      <div className="absolute left-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white">
                        <Activity className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium text-gray-900">{entry.diagnosis}</p>
                            <p className="text-sm text-gray-600">{entry.doctor}</p>
                          </div>
                          <Badge variant="outline">{entry.type}</Badge>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">{entry.notes}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          {entry.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recetas" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recetas Médicas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: '15 Mar 2026', doctor: 'Dr. Carlos Martínez', medications: ['Paracetamol 500mg', 'Ambroxol 30mg'], status: 'Activa' },
                  { date: '5 Mar 2026', doctor: 'Dr. Carlos Martínez', medications: ['Enalapril 10mg'], status: 'Activa' },
                ].map((recipe, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{recipe.doctor}</p>
                        <p className="text-sm text-gray-600">{recipe.date}</p>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {recipe.status}
                      </Badge>
                    </div>
                    <div className="space-y-1 mt-2">
                      {recipe.medications.map((med, midx) => (
                        <p key={midx} className="text-sm text-gray-700">• {med}</p>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" onClick={() => navigate('/prescriptions')}>Ver Detalle</Button>
                      <Button size="sm" variant="outline">Descargar</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pagos" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Pagos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: '15 Mar 2026', concept: 'Consulta General', amount: 850, status: 'Pagado', method: 'Tarjeta' },
                  { date: '10 Mar 2026', concept: 'Electrocardiograma', amount: 1200, status: 'Pagado', method: 'Efectivo' },
                  { date: '5 Mar 2026', concept: 'Consulta General', amount: 850, status: 'Pagado', method: 'Transferencia' },
                ].map((payment, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{payment.concept}</p>
                      <p className="text-sm text-gray-600">{payment.date} • {payment.method}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg">${payment.amount}</p>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {payment.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documentos" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Documentos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'Identificación Oficial', type: 'PDF', date: '1 Ene 2026' },
                  { name: 'Comprobante de Domicilio', type: 'PDF', date: '1 Ene 2026' },
                  { name: 'Consentimiento Informado', type: 'PDF', date: '5 Mar 2026' },
                ].map((doc, idx) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded bg-red-100 flex items-center justify-center">
                        <Paperclip className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{doc.name}</p>
                        <p className="text-xs text-gray-600">{doc.type} • {doc.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

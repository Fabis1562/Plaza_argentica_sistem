import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { User, Calendar, Award, FileText, Clock } from 'lucide-react';

export default function HumanResources() {
  const employees = [
    { id: 1, name: 'Dr. Carlos Martínez', position: 'Médico General', department: 'Medicina', status: 'active', photo: null },
    { id: 2, name: 'Dra. Ana López', position: 'Cardióloga', department: 'Especialidades', status: 'active', photo: null },
    { id: 3, name: 'María García', position: 'Recepcionista', department: 'Administración', status: 'active', photo: null },
    { id: 4, name: 'Roberto Sánchez', position: 'Enfermero', department: 'Enfermería', status: 'vacation', photo: null },
    { id: 5, name: 'Laura Fernández', position: 'Administradora', department: 'Administración', status: 'active', photo: null },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Recursos Humanos</h1>
          <p className="text-gray-500 mt-1">Gestión integral de personal</p>
        </div>
        <Button>Nuevo Empleado</Button>
      </div>

      <Tabs defaultValue="directorio">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="directorio">Directorio</TabsTrigger>
          <TabsTrigger value="horarios">Horarios</TabsTrigger>
          <TabsTrigger value="permisos">Permisos</TabsTrigger>
          <TabsTrigger value="evaluaciones">Evaluaciones</TabsTrigger>
          <TabsTrigger value="capacitacion">Capacitación</TabsTrigger>
          <TabsTrigger value="nomina">Nómina</TabsTrigger>
        </TabsList>

        <TabsContent value="directorio" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {employees.map((employee) => (
              <Card key={employee.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-xl font-bold text-blue-600">
                        {employee.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{employee.name}</h3>
                      <p className="text-sm text-gray-600">{employee.position}</p>
                      <p className="text-xs text-gray-500 mt-1">{employee.department}</p>
                      <Badge
                        variant="outline"
                        className={`mt-2 ${
                          employee.status === 'active' ? 'bg-green-50 text-green-700 border-green-200' :
                          employee.status === 'vacation' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          'bg-gray-50 text-gray-700 border-gray-200'
                        }`}
                      >
                        {employee.status === 'active' ? 'Activo' : 
                         employee.status === 'vacation' ? 'Vacaciones' : 'Inactivo'}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1">Ver</Button>
                    <Button size="sm" variant="outline" className="flex-1">Editar</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="horarios" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Turnos y Disponibilidad</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {employees.map((employee) => (
                  <div key={employee.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="font-medium">{employee.name}</p>
                        <p className="text-sm text-gray-600">Lun - Vie: 9:00 AM - 5:00 PM</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">Editar Horario</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permisos" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Solicitudes de Permisos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { employee: 'Roberto Sánchez', type: 'Vacaciones', dates: '20-24 Mar 2026', status: 'approved' },
                  { employee: 'María García', type: 'Permiso Personal', dates: '22 Mar 2026', status: 'pending' },
                ].map((request, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{request.employee}</p>
                      <p className="text-sm text-gray-600">{request.type} - {request.dates}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={request.status === 'approved' ? 
                        'bg-green-50 text-green-700 border-green-200' :
                        'bg-yellow-50 text-yellow-700 border-yellow-200'}
                    >
                      {request.status === 'approved' ? 'Aprobado' : 'Pendiente'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="evaluaciones" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Evaluaciones de Desempeño</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {employees.slice(0, 3).map((employee) => (
                  <div key={employee.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <div>
                        <p className="font-medium">{employee.name}</p>
                        <p className="text-sm text-gray-600">Última evaluación: Ene 2026</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg text-green-600">4.5/5</p>
                      <Button size="sm" variant="outline" className="mt-1">Ver Detalle</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="capacitacion" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Cursos y Certificaciones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Primeros Auxilios', date: '15 Abr 2026', participants: 5 },
                  { name: 'Atención al Paciente', date: '22 Abr 2026', participants: 8 },
                  { name: 'Seguridad e Higiene', date: '5 May 2026', participants: 12 },
                ].map((course, idx) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center">
                        <Award className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{course.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{course.date}</p>
                        <p className="text-xs text-gray-500 mt-1">{course.participants} participantes</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="nomina" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Resumen de Nómina - Marzo 2026</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600">Total Nómina</p>
                  <p className="text-2xl font-bold text-blue-600">$125,000</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600">Empleados</p>
                  <p className="text-2xl font-bold text-green-600">{employees.length}</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600">Promedio</p>
                  <p className="text-2xl font-bold text-purple-600">$25,000</p>
                </div>
              </div>

              <div className="space-y-2">
                {employees.map((employee) => (
                  <div key={employee.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{employee.name}</p>
                      <p className="text-sm text-gray-600">{employee.position}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">$25,000</p>
                      <Button size="sm" variant="ghost">Ver Detalle</Button>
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

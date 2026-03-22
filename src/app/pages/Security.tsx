import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Shield, Camera, AlertTriangle, Users, Car, Clock } from 'lucide-react';

export default function Security() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Seguridad y Accesos</h1>
          <p className="text-gray-500 mt-1">Control y monitoreo de seguridad</p>
        </div>
        <Button variant="destructive" className="bg-red-600 hover:bg-red-700">
          <AlertTriangle className="w-4 h-4 mr-2" />
          Botón de Pánico
        </Button>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Sistema de Alarma</p>
                <p className="font-semibold text-green-600">Activado</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Camera className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Cámaras Activas</p>
                <p className="font-semibold">12/12</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Personal en Turno</p>
                <p className="font-semibold">2 Guardias</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Car className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Estacionamiento</p>
                <p className="font-semibold">24/50 lugares</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cameras Grid */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Cámaras de Vigilancia</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { id: 1, location: 'Entrada Principal', status: 'active' },
                  { id: 2, location: 'Lobby', status: 'active' },
                  { id: 3, location: 'Estacionamiento', status: 'active' },
                  { id: 4, location: 'Piso 1', status: 'active' },
                  { id: 5, location: 'Piso 2', status: 'active' },
                  { id: 6, location: 'Piso 3', status: 'active' },
                  { id: 7, location: 'Salida Emergencia', status: 'active' },
                  { id: 8, location: 'Área de Servicio', status: 'active' },
                  { id: 9, location: 'Elevador', status: 'active' },
                ].map((camera) => (
                  <div
                    key={camera.id}
                    className="aspect-video bg-gray-900 rounded-lg relative overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-500"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Camera className="w-8 h-8 text-gray-600" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                      <p className="text-white text-xs font-medium">{camera.location}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-green-400 text-xs">En vivo</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Real-time Access Log */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Registro de Accesos en Tiempo Real</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {[
                { time: '14:35', person: 'Dr. Carlos Martínez', type: 'entrada', access: 'Entrada Principal' },
                { time: '14:30', person: 'Visitante: Juan Pérez', type: 'entrada', access: 'Recepción' },
                { time: '14:25', person: 'María García', type: 'salida', access: 'Entrada Principal' },
                { time: '14:20', person: 'Dra. Ana López', type: 'entrada', access: 'Entrada Principal' },
                { time: '14:15', person: 'Visitante: Carlos López', type: 'entrada', access: 'Recepción' },
                { time: '14:10', person: 'Roberto Sánchez', type: 'entrada', access: 'Entrada Personal' },
              ].map((log, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2 bg-gray-50 rounded text-xs">
                  <div className="flex-shrink-0">
                    <Clock className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{log.time}</span>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          log.type === 'entrada' ? 'bg-green-50 text-green-700 border-green-200' :
                          'bg-blue-50 text-blue-700 border-blue-200'
                        }`}
                      >
                        {log.type === 'entrada' ? 'Entrada' : 'Salida'}
                      </Badge>
                    </div>
                    <p className="text-gray-700 truncate">{log.person}</p>
                    <p className="text-gray-500">{log.access}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for detailed views */}
      <Tabs defaultValue="accesos">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="accesos">Historial de Accesos</TabsTrigger>
          <TabsTrigger value="incidentes">Incidentes</TabsTrigger>
          <TabsTrigger value="rondines">Rondines</TabsTrigger>
          <TabsTrigger value="visitantes">Visitantes</TabsTrigger>
        </TabsList>

        <TabsContent value="accesos" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Accesos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Array.from({ length: 10 }, (_, idx) => ({
                  time: `${14 - idx}:${(35 - idx * 5).toString().padStart(2, '0')}`,
                  person: ['Dr. Carlos Martínez', 'María García', 'Dra. Ana López', 'Visitante'][idx % 4],
                  type: idx % 2 === 0 ? 'entrada' : 'salida',
                })).map((log, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{log.person}</p>
                      <p className="text-xs text-gray-600">Entrada Principal</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{log.time}</p>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          log.type === 'entrada' ? 'bg-green-50 text-green-700 border-green-200' :
                          'bg-blue-50 text-blue-700 border-blue-200'
                        }`}
                      >
                        {log.type === 'entrada' ? 'Entrada' : 'Salida'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidentes" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Reportes de Incidentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: '15 Mar 2026', type: 'Alarma de incendio - Falsa', severity: 'low', status: 'resolved' },
                  { date: '10 Mar 2026', type: 'Discusión en estacionamiento', severity: 'medium', status: 'resolved' },
                  { date: '5 Mar 2026', type: 'Acceso no autorizado detectado', severity: 'high', status: 'resolved' },
                ].map((incident, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{incident.type}</p>
                        <p className="text-sm text-gray-600">{incident.date}</p>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          incident.severity === 'low' ? 'bg-green-50 text-green-700 border-green-200' :
                          incident.severity === 'medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                          'bg-red-50 text-red-700 border-red-200'
                        }
                      >
                        {incident.severity === 'low' ? 'Baja' :
                         incident.severity === 'medium' ? 'Media' : 'Alta'}
                      </Badge>
                    </div>
                    <Button size="sm" variant="outline">Ver Evidencia</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="visitantes" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Registro de Visitantes</CardTitle>
              <Button size="sm">Nuevo Pase</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { name: 'Juan Pérez', visiting: 'Dr. Carlos Martínez', time: '14:30', status: 'inside' },
                  { name: 'Carlos López', visiting: 'Dra. Ana López', time: '14:15', status: 'inside' },
                  { name: 'María Rodríguez', visiting: 'Consultorio 203', time: '13:45', status: 'exited' },
                ].map((visitor, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{visitor.name}</p>
                      <p className="text-xs text-gray-600">Visitando: {visitor.visiting}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{visitor.time}</p>
                      <Badge
                        variant="outline"
                        className={visitor.status === 'inside' ?
                          'bg-green-50 text-green-700 border-green-200' :
                          'bg-gray-50 text-gray-700 border-gray-200'}
                      >
                        {visitor.status === 'inside' ? 'Dentro' : 'Salió'}
                      </Badge>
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

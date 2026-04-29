import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Switch } from '../components/ui/switch';
import { Users, Database, Plug, Shield, Archive, FileText, Palette } from 'lucide-react';

export default function Administration() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Administración y Configuración</h1>
        <p className="text-gray-500 mt-1">Configuración central del sistema</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Menu */}
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start">
            <Users className="w-4 h-4 mr-2" />
            Usuarios y Roles
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Database className="w-4 h-4 mr-2" />
            Catálogos
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Plug className="w-4 h-4 mr-2" />
            Integraciones
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Shield className="w-4 h-4 mr-2" />
            Seguridad
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Archive className="w-4 h-4 mr-2" />
            Respaldos
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <FileText className="w-4 h-4 mr-2" />
            Auditoría
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Palette className="w-4 h-4 mr-2" />
            Personalización
          </Button>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="users">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="users">Usuarios</TabsTrigger>
              <TabsTrigger value="catalogs">Catálogos</TabsTrigger>
              <TabsTrigger value="integrations">Integraciones</TabsTrigger>
              <TabsTrigger value="security">Seguridad</TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="mt-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Gestión de Usuarios</CardTitle>
                  <Button>Nuevo Usuario</Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'Dr. Carlos Martínez', role: 'Médico', status: 'active', email: 'carlos@example.com' },
                      { name: 'Dra. Ana López', role: 'Médico', status: 'active', email: 'ana@example.com' },
                      { name: 'María García', role: 'Recepcionista', status: 'active', email: 'maria@example.com' },
                      { name: 'Admin Sistema', role: 'Administrador', status: 'active', email: 'admin@example.com' },
                    ].map((user, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <Badge variant="outline" className="mt-1 bg-blue-50 text-blue-700 border-blue-200">
                            {user.role}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3">
                          <Switch checked={user.status === 'active'} />
                          <Button size="sm" variant="outline">Editar</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Permisos por Rol (RBAC)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {['Paciente', 'Médico', 'Recepcionista', 'Administrador'].map((role, idx) => (
                      <div key={idx} className="p-4 border border-gray-200 rounded-lg">
                        <p className="font-medium mb-3">{role}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {['Ver Citas', 'Crear Citas', 'Ver Expedientes Médicos', 'Recetario Electrónico', 'Facturación', 'Gestión de Locales'].map((permission, pidx) => (
                            <div key={pidx} className="flex items-center gap-2 text-sm">
                              <Switch
                                checked={
                                  (role === 'Administrador') ||
                                  (role === 'Médico' && (permission.includes('Expedientes') || permission.includes('Recetario') || permission.includes('Ver Citas') || permission.includes('Crear Citas'))) ||
                                  (role === 'Recepcionista' && (permission.includes('Citas') || permission.includes('Facturación'))) ||
                                  (role === 'Paciente' && permission.includes('Ver Citas'))
                                }
                                disabled
                              />
                              <span className="text-gray-700">{permission}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="catalogs" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Especialidades Médicas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {['Medicina General', 'Cardiología', 'Pediatría', 'Odontología', 'Dermatología'].map((specialty, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{specialty}</span>
                          <Button size="sm" variant="ghost">Editar</Button>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-3">Agregar Especialidad</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Tipos de Consulta</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {['Primera vez', 'Seguimiento', 'Urgencia', 'Revisión', 'Control'].map((type, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{type}</span>
                          <Button size="sm" variant="ghost">Editar</Button>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-3">Agregar Tipo</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Servicios</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {['Consulta General - $850', 'Electrocardiograma - $1200', 'Análisis de Sangre - $600'].map((service, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm">{service}</span>
                          <Button size="sm" variant="ghost">Editar</Button>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-3">Agregar Servicio</Button>
                  </CardContent>
                </Card>

                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-sm">Inmuebles y Locales Clínicos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        { name: 'Consultorio 102', features: '25 m² • Torre A', price: '$12,500 MXN', status: 'Disponible' },
                        { name: 'Consultorio 305', features: '35 m² • Torre B', price: '$15,800 MXN', status: 'Disponible' },
                        { name: 'Local PB-01 Farmacia', features: '80 m² • Planta Baja', price: '$45,000 MXN', status: 'Ocupado' }
                      ].map((local, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div>
                            <span className="font-semibold text-sm text-slate-800">{local.name}</span>
                            <p className="text-xs text-slate-500">{local.features} • Renta: {local.price}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className={local.status === 'Disponible' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'}>
                              {local.status}
                            </Badge>
                            <Button size="sm" variant="ghost">Editar Tarifas</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-3">Registrar Nuevo Local</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="integrations" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Integraciones y APIs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'Pasarela de Pagos', service: 'Stripe', status: 'active', lastSync: '18 Mar 2026 14:30' },
                    { name: 'Facturación SAT', service: 'Facturapi', status: 'active', lastSync: '18 Mar 2026 10:15' },
                    { name: 'Servicio SMS', service: 'Twilio', status: 'active', lastSync: '18 Mar 2026 09:00' },
                    { name: 'Email Marketing', service: 'SendGrid', status: 'inactive', lastSync: 'N/A' },
                  ].map((integration, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{integration.name}</p>
                        <p className="text-sm text-gray-600">{integration.service}</p>
                        <p className="text-xs text-gray-500 mt-1">Última sincronización: {integration.lastSync}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant="outline"
                          className={integration.status === 'active' ?
                            'bg-green-50 text-green-700 border-green-200' :
                            'bg-gray-50 text-gray-700 border-gray-200'}
                        >
                          {integration.status === 'active' ? 'Activo' : 'Inactivo'}
                        </Badge>
                        <Button size="sm" variant="outline">Configurar</Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Logs de Sincronización</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {[
                      { time: '14:30', service: 'Stripe', action: 'Pago procesado', status: 'success' },
                      { time: '10:15', service: 'Facturapi', action: 'Factura generada', status: 'success' },
                      { time: '09:00', service: 'Twilio', action: 'SMS enviado', status: 'success' },
                      { time: '08:30', service: 'SendGrid', action: 'Email fallido', status: 'error' },
                    ].map((log, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 text-sm">
                        <div className="flex items-center gap-3">
                          <span className="text-gray-600">{log.time}</span>
                          <span className="font-medium">{log.service}</span>
                          <span className="text-gray-600">{log.action}</span>
                        </div>
                        <Badge
                          variant="outline"
                          className={log.status === 'success' ?
                            'bg-green-50 text-green-700 border-green-200' :
                            'bg-red-50 text-red-700 border-red-200'}
                        >
                          {log.status === 'success' ? 'Éxito' : 'Error'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="mt-6">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Políticas de Seguridad</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Autenticación de Dos Factores (2FA)</p>
                        <p className="text-xs text-gray-600">Requerida para médicos y administradores</p>
                      </div>
                      <Switch checked={true} />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Longitud mínima de contraseña</p>
                        <p className="text-xs text-gray-600">Mínimo 8 caracteres</p>
                      </div>
                      <input
                        type="number"
                        value={8}
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                        readOnly
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Expiración de sesión (minutos)</p>
                        <p className="text-xs text-gray-600">Tiempo de inactividad antes de cerrar sesión</p>
                      </div>
                      <input
                        type="number"
                        value={30}
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                        readOnly
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Bloqueo por intentos fallidos</p>
                        <p className="text-xs text-gray-600">Bloquear cuenta después de 5 intentos</p>
                      </div>
                      <Switch checked={true} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Sesiones Activas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        { user: 'Dr. Carlos Martínez', ip: '192.168.1.100', device: 'Chrome - Windows', lastActive: '5 min ago' },
                        { user: 'María García', ip: '192.168.1.105', device: 'Safari - macOS', lastActive: '12 min ago' },
                        { user: 'Admin Sistema', ip: '192.168.1.1', device: 'Firefox - Linux', lastActive: '2 min ago' },
                      ].map((session, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{session.user}</p>
                            <p className="text-xs text-gray-600">{session.device} • {session.ip}</p>
                            <p className="text-xs text-gray-500">Última actividad: {session.lastActive}</p>
                          </div>
                          <Button size="sm" variant="outline" className="text-red-600">
                            Cerrar
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

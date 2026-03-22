import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Wrench, AlertTriangle, CheckCircle, Package, Trash2 } from 'lucide-react';

export default function Maintenance() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mantenimiento y Operaciones</h1>
        <p className="text-gray-500 mt-1">Control de equipos, inventario y RPBI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Equipment Column */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Equipos e Instalaciones</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: 'Aire Acondicionado Piso 1', status: 'ok', lastCheck: '10 Mar 2026' },
              { name: 'Elevador Principal', status: 'warning', lastCheck: '5 Mar 2026' },
              { name: 'Sistema Eléctrico', status: 'ok', lastCheck: '15 Mar 2026' },
              { name: 'Planta de Emergencia', status: 'ok', lastCheck: '12 Mar 2026' },
              { name: 'Sistema de Agua', status: 'fault', lastCheck: '1 Mar 2026' },
            ].map((equipment, idx) => (
              <button
                key={idx}
                className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-start gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    equipment.status === 'ok' ? 'bg-green-100' :
                    equipment.status === 'warning' ? 'bg-yellow-100' :
                    'bg-red-100'
                  }`}>
                    {equipment.status === 'ok' ? <CheckCircle className="w-4 h-4 text-green-600" /> :
                     equipment.status === 'warning' ? <AlertTriangle className="w-4 h-4 text-yellow-600" /> :
                     <AlertTriangle className="w-4 h-4 text-red-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{equipment.name}</p>
                    <p className="text-xs text-gray-500">Última revisión: {equipment.lastCheck}</p>
                  </div>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Maintenance Tasks Column */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm">Mantenimientos Programados</CardTitle>
            <Button size="sm">Nuevo</Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { equipment: 'Elevador Principal', date: '20 Mar 2026', technician: 'Juan Técnico', type: 'Preventivo' },
              { equipment: 'Aire Acondicionado', date: '22 Mar 2026', technician: 'Carlos Servicio', type: 'Preventivo' },
              { equipment: 'Sistema de Agua', date: '18 Mar 2026', technician: 'Roberto Plomería', type: 'Correctivo' },
            ].map((task, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-sm">{task.equipment}</p>
                    <p className="text-xs text-gray-600">{task.technician}</p>
                  </div>
                  <Badge variant="outline" className={
                    task.type === 'Preventivo' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    'bg-orange-50 text-orange-700 border-orange-200'
                  }>
                    {task.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Wrench className="w-3 h-3" />
                  {task.date}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Inventory & RPBI Column */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Inventario y RPBI</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs font-medium text-gray-600 mb-2">Inventario Crítico</p>
              <div className="space-y-2">
                {[
                  { item: 'Guantes de látex', stock: 150, min: 200, status: 'low' },
                  { item: 'Mascarillas N95', stock: 450, min: 300, status: 'ok' },
                  { item: 'Alcohol en gel', stock: 80, min: 100, status: 'low' },
                ].map((supply, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium">{supply.item}</p>
                      <p className="text-xs text-gray-500">Stock: {supply.stock}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={supply.status === 'ok' ? 
                        'bg-green-50 text-green-700 border-green-200' :
                        'bg-orange-50 text-orange-700 border-orange-200'}
                    >
                      {supply.status === 'ok' ? 'Normal' : 'Bajo'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t">
              <p className="text-xs font-medium text-gray-600 mb-2">Control RPBI</p>
              <div className="space-y-2">
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Trash2 className="w-4 h-4 text-red-600" />
                    <p className="font-medium text-sm text-red-900">Contenedor Piso 1</p>
                  </div>
                  <p className="text-xs text-red-700">Capacidad: 85% - Programar retiro</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Trash2 className="w-4 h-4 text-yellow-600" />
                    <p className="font-medium text-sm text-yellow-900">Contenedor Piso 2</p>
                  </div>
                  <p className="text-xs text-yellow-700">Capacidad: 60%</p>
                </div>
                <div className="text-xs text-gray-600">
                  <p>Último retiro: 10 Mar 2026</p>
                  <p>Próximo retiro: 25 Mar 2026</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Maintenance History */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Mantenimientos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              { date: '15 Mar 2026', equipment: 'Sistema Eléctrico', type: 'Preventivo', technician: 'Miguel Electricista', status: 'completed' },
              { date: '12 Mar 2026', equipment: 'Planta de Emergencia', type: 'Preventivo', technician: 'Jorge Mecánico', status: 'completed' },
              { date: '10 Mar 2026', equipment: 'Aire Acondicionado', type: 'Correctivo', technician: 'Carlos Servicio', status: 'completed' },
            ].map((record, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{record.equipment}</p>
                    <p className="text-xs text-gray-600">{record.technician} • {record.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{record.date}</p>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 mt-1">
                    Completado
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

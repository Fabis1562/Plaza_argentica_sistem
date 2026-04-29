import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Building2, MapPin, Phone, Mail, DollarSign, FileText } from 'lucide-react';
import { useNavigate } from 'react-router';

const premisesData = [
  { id: 101, floor: 1, tenant: 'Consultorio Dental Dr. Gómez', specialty: 'Odontología', rent: 12000, status: 'paid', phone: '555-0201' },
  { id: 105, floor: 1, tenant: 'Laboratorio Clínico', specialty: 'Análisis Clínicos', rent: 15000, status: 'late30', phone: '555-0205' },
  { id: 203, floor: 2, tenant: 'Fisioterapia y Rehabilitación', specialty: 'Fisioterapia', rent: 10000, phone: '555-0203', status: 'paid' },
  { id: 205, floor: 2, tenant: 'Consultorio Psicología', specialty: 'Psicología', rent: 9000, status: 'late15', phone: '555-0206' },
  { id: 301, floor: 3, tenant: 'Nutrición Integral', specialty: 'Nutrición', rent: 8500, status: 'paid', phone: '555-0301' },
  { id: 302, floor: 3, tenant: '', specialty: '', rent: 8500, status: 'available', phone: '' },
  { id: 303, floor: 3, tenant: 'Medicina General', specialty: 'Medicina General', rent: 11000, status: 'paid', phone: '555-0303' },
  { id: 304, floor: 3, tenant: '', specialty: '', rent: 8500, status: 'maintenance', phone: '' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'available': return 'bg-green-500';
    case 'paid': return 'bg-blue-500';
    case 'late15': return 'bg-yellow-500';
    case 'late30': return 'bg-orange-500';
    case 'late45': return 'bg-red-500';
    case 'maintenance': return 'bg-gray-500';
    default: return 'bg-gray-300';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'available': return 'Disponible';
    case 'paid': return 'Al día';
    case 'late15': return 'Mora 1-15 días';
    case 'late30': return 'Mora 16-30 días';
    case 'late45': return 'Mora +30 días';
    case 'maintenance': return 'Mantenimiento';
    default: return status;
  }
};

export default function Tenants() {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedPremise, setSelectedPremise] = useState<any>(null);
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Inquilinos y Locales</h1>
          <p className="text-gray-500 mt-1">Administración de la Torre médica</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'map' ? 'default' : 'outline'}
            onClick={() => setViewMode('map')}
          >
            Vista Mapa
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            onClick={() => setViewMode('list')}
          >
            Vista Lista
          </Button>
        </div>
      </div>

      {viewMode === 'map' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map View */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Plano de la Torre</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[1, 2, 3].map((floor) => (
                    <div key={floor}>
                      <h3 className="font-semibold text-sm text-gray-700 mb-3">Piso {floor}</h3>
                      <div className="grid grid-cols-4 gap-3">
                        {premisesData.filter(p => p.floor === floor).map((premise) => (
                          <button
                            key={premise.id}
                            onClick={() => setSelectedPremise(premise)}
                            className={`${getStatusColor(premise.status)} text-white rounded-lg p-4 hover:opacity-90 transition-all hover:scale-105`}
                          >
                            <div className="font-bold text-lg">Local {premise.id}</div>
                            <div className="text-xs mt-1 opacity-90">
                              {premise.tenant ? premise.specialty : getStatusLabel(premise.status)}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-6 pt-6 border-t">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-green-500"></div>
                    <span className="text-xs">Disponible</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-blue-500"></div>
                    <span className="text-xs">Al día</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-yellow-500"></div>
                    <span className="text-xs">Mora 1-15</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-orange-500"></div>
                    <span className="text-xs">Mora 16-30</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-red-500"></div>
                    <span className="text-xs">Mora +30</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-gray-500"></div>
                    <span className="text-xs">Mantenimiento</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detail Panel */}
          <div>
            {selectedPremise ? (
              <Card>
                <CardHeader>
                  <CardTitle>Local {selectedPremise.id}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="info">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="info">Info</TabsTrigger>
                      <TabsTrigger value="pagos">Pagos</TabsTrigger>
                      <TabsTrigger value="contrato">Contrato</TabsTrigger>
                    </TabsList>

                    <TabsContent value="info" className="space-y-4">
                      {selectedPremise.tenant ? (
                        <>
                          <div>
                            <p className="text-sm text-gray-600">Inquilino</p>
                            <p className="font-medium">{selectedPremise.tenant}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Especialidad</p>
                            <p className="font-medium">{selectedPremise.specialty}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Renta Mensual</p>
                            <p className="font-medium text-lg">${selectedPremise.rent}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Estado</p>
                            <Badge className={`${getStatusColor(selectedPremise.status)} text-white border-0`}>
                              {getStatusLabel(selectedPremise.status)}
                            </Badge>
                          </div>
                          <div className="space-y-2 pt-4 border-t">
                            <Button className="w-full" size="sm">
                              <Phone className="w-4 h-4 mr-2" />
                              {selectedPremise.phone}
                            </Button>
                            <Button className="w-full" variant="outline" size="sm">
                              <Mail className="w-4 h-4 mr-2" />
                              Enviar Mensaje
                            </Button>
                            <Button className="w-full" variant="outline" size="sm" onClick={() => navigate('/financial')}>
                              <DollarSign className="w-4 h-4 mr-2" />
                              Registrar Pago
                            </Button>
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-8">
                          <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                          <p className="text-gray-500">
                            {selectedPremise.status === 'available' ? 'Local Disponible' : 'En Mantenimiento'}
                          </p>
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="pagos">
                      <div className="space-y-2">
                        {selectedPremise.tenant && [
                          { month: 'Mar 2026', amount: selectedPremise.rent, status: selectedPremise.status },
                          { month: 'Feb 2026', amount: selectedPremise.rent, status: 'paid' },
                          { month: 'Ene 2026', amount: selectedPremise.rent, status: 'paid' },
                        ].map((payment, idx) => (
                          <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">{payment.month}</span>
                              <Badge
                                variant="outline"
                                className={payment.status === 'paid' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}
                              >
                                {payment.status === 'paid' ? 'Pagado' : 'Pendiente'}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">${payment.amount}</p>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="contrato">
                      <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-start" size="sm">
                          <FileText className="w-4 h-4 mr-2" />
                          Ver Contrato
                        </Button>
                        <div className="text-sm space-y-2 text-gray-600">
                          <p><strong>Inicio:</strong> 1 Ene 2024</p>
                          <p><strong>Vencimiento:</strong> 31 Dic 2026</p>
                          <p><strong>Incremento:</strong> 5% anual</p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="pt-6 text-center py-12">
                  <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Selecciona un local para ver detalles</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Lista de Inquilinos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {premisesData.filter(p => p.tenant).map((premise) => (
                <div
                  key={premise.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedPremise(premise)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Local {premise.id} - {premise.tenant}</p>
                      <p className="text-sm text-gray-600">{premise.specialty}</p>
                      <p className="text-sm text-gray-500">{premise.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">${premise.rent}</p>
                    <Badge className={`${getStatusColor(premise.status)} text-white border-0 mt-1`}>
                      {getStatusLabel(premise.status)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { TrendingUp, TrendingDown, DollarSign, FileText, CreditCard, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router';

const mockChartData = [
  { day: 'Lun', ingresos: 12000, egresos: 3000 },
  { day: 'Mar', ingresos: 15000, egresos: 4000 },
  { day: 'Mié', ingresos: 10000, egresos: 2500 },
  { day: 'Jue', ingresos: 18000, egresos: 5000 },
  { day: 'Vie', ingresos: 14000, egresos: 3500 },
  { day: 'Sáb', ingresos: 8000, egresos: 2000 },
  { day: 'Dom', ingresos: 5000, egresos: 1000 },
];

export default function Financial() {
  const [viewType, setViewType] = useState('both');
  const [period, setPeriod] = useState('week');
  const [viewMode, setViewMode] = useState('summary');
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      {/* Header with Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión Financiera</h1>
          <p className="text-gray-500 mt-1">Control unificado de ingresos y egresos</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Tipo</label>
              <Select value={viewType} onValueChange={setViewType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medical">Consultas Médicas</SelectItem>
                  <SelectItem value="rental">Rentas de Locales</SelectItem>
                  <SelectItem value="both">Ambos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Período</label>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Hoy</SelectItem>
                  <SelectItem value="week">Semana</SelectItem>
                  <SelectItem value="month">Mes</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Vista</label>
              <Select value={viewMode} onValueChange={setViewMode}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Resumen</SelectItem>
                  <SelectItem value="detailed">Detallado</SelectItem>
                  <SelectItem value="charts">Gráficas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Ingresos Totales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">$82,000</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm">+12% vs período anterior</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Egresos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">$21,000</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingDown className="w-4 h-4" />
              <p className="text-sm">-5% vs período anterior</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Utilidad</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">$61,000</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm">+18% vs período anterior</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Cuentas por Cobrar</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">$15,500</p>
            <p className="text-sm text-gray-600 mt-1">8 facturas pendientes</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      {viewMode === 'charts' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Ingresos vs Egresos (7 días)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="ingresos" fill="#10b981" />
                  <Bar dataKey="egresos" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tendencia de Ingresos</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="ingresos" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="facturacion">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="facturacion">Facturación</TabsTrigger>
          <TabsTrigger value="pagos">Pagos</TabsTrigger>
          <TabsTrigger value="conciliacion">Conciliación</TabsTrigger>
          <TabsTrigger value="reportes">Reportes</TabsTrigger>
          <TabsTrigger value="rentas">Rentas</TabsTrigger>
        </TabsList>

        <TabsContent value="facturacion" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Facturas</CardTitle>
              <Button>
                <FileText className="w-4 h-4 mr-2" />
                Nueva Factura
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Folio</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Concepto</TableHead>
                    <TableHead>Monto</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { folio: 'F-001', client: 'Juan Pérez', concept: 'Consulta General', amount: 850, date: '18 Mar 2026', status: 'paid' },
                    { folio: 'F-002', client: 'María García', concept: 'Estudios de Lab', amount: 1200, date: '18 Mar 2026', status: 'pending' },
                    { folio: 'F-003', client: 'Carlos López', concept: 'Consulta Especializada', amount: 1500, date: '17 Mar 2026', status: 'paid' },
                    { folio: 'F-004', client: 'Ana Martínez', concept: 'Consulta General', amount: 850, date: '17 Mar 2026', status: 'overdue' },
                  ].map((invoice) => (
                    <TableRow key={invoice.folio}>
                      <TableCell className="font-medium">{invoice.folio}</TableCell>
                      <TableCell>{invoice.client}</TableCell>
                      <TableCell>{invoice.concept}</TableCell>
                      <TableCell>${invoice.amount}</TableCell>
                      <TableCell>{invoice.date}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            invoice.status === 'paid' ? 'bg-green-50 text-green-700 border-green-200' :
                            invoice.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                            'bg-red-50 text-red-700 border-red-200'
                          }
                        >
                          {invoice.status === 'paid' ? 'Pagado' :
                           invoice.status === 'pending' ? 'Pendiente' : 'Vencido'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost">Ver</Button>
                          {invoice.status !== 'paid' && <Button size="sm" variant="ghost">Cobrar</Button>}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pagos" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Procesar Pagos</CardTitle>
              <Button>
                <CreditCard className="w-4 h-4 mr-2" />
                Nuevo Pago
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: 1, client: 'Laura Fernández', amount: 850, method: 'pending' },
                  { id: 2, client: 'Miguel Torres', amount: 1200, method: 'pending' },
                ].map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{payment.client}</p>
                      <p className="text-sm text-gray-600">Pendiente de pago</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-semibold text-lg">${payment.amount}</p>
                      <Button size="sm">Procesar</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rentas" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Rentas de Locales</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Local</TableHead>
                    <TableHead>Inquilino</TableHead>
                    <TableHead>Renta Mensual</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Próximo Vencimiento</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { local: '101', tenant: 'Consultorio Dental', rent: 12000, status: 'paid', due: '1 Abr 2026' },
                    { local: '105', tenant: 'Laboratorio Clínico', rent: 15000, status: 'overdue', due: '1 Mar 2026' },
                    { local: '203', tenant: 'Fisioterapia', rent: 10000, status: 'paid', due: '1 Abr 2026' },
                  ].map((rental) => (
                    <TableRow key={rental.local}>
                      <TableCell className="font-medium">Local {rental.local}</TableCell>
                      <TableCell>{rental.tenant}</TableCell>
                      <TableCell>${rental.rent}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            rental.status === 'paid' ? 'bg-green-50 text-green-700 border-green-200' :
                            'bg-red-50 text-red-700 border-red-200'
                          }
                        >
                          {rental.status === 'paid' ? 'Al día' : 'Mora'}
                        </Badge>
                      </TableCell>
                      <TableCell>{rental.due}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="ghost" onClick={() => navigate('/tenants')}>Gestionar</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reportes" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Exportar Reportes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-between">
                <span>Reporte de Ingresos Mensuales</span>
                <Download className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between">
                <span>Estado de Resultados</span>
                <Download className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between">
                <span>Cuentas por Cobrar</span>
                <Download className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between">
                <span>Conciliación Bancaria</span>
                <Download className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

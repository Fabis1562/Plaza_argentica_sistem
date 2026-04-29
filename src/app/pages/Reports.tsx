import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { TrendingUp, TrendingDown, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAuth } from '../contexts/AuthContext';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Reports() {
  const { user } = useAuth();
  const isMedico = user?.role === 'medico';

  const [reportType, setReportType] = useState('medical');
  const [period, setPeriod] = useState('month');

  const occupancyData = [
    { day: 'Lun', value: 85 },
    { day: 'Mar', value: 90 },
    { day: 'Mié', value: 78 },
    { day: 'Jue', value: 92 },
    { day: 'Vie', value: 88 },
    { day: 'Sáb', value: 65 },
    { day: 'Dom', value: 45 },
  ];

  const incomeData = isMedico ? [
    { month: 'Ene', income: 45000 },
    { month: 'Feb', income: 52000 },
    { month: 'Mar', income: 58000 },
  ] : [
    { month: 'Ene', income: 2100000 },
    { month: 'Feb', income: 2300000 },
    { month: 'Mar', income: 2400000 },
  ];

  const specialtyData = isMedico ? [
    { name: 'Consultas 1ra vez', value: 40 },
    { name: 'Seguimientos', value: 35 },
    { name: 'Procedimientos', value: 25 },
  ] : [
    { name: 'Medicina General', value: 35 },
    { name: 'Cardiología', value: 20 },
    { name: 'Pediatría', value: 18 },
    { name: 'Odontología', value: 15 },
    { name: 'Otros', value: 12 },
  ];

  const quarterlyData = isMedico ? [
    { quarter: 'Q1 2025', value: 130000 },
    { quarter: 'Q2 2025', value: 145000 },
    { quarter: 'Q3 2025', value: 152000 },
    { quarter: 'Q4 2025', value: 168000 },
  ] : [
    { quarter: 'Q1 2025', value: 6200000 },
    { quarter: 'Q2 2025', value: 6800000 },
    { quarter: 'Q3 2025', value: 7100000 },
    { quarter: 'Q4 2025', value: 7500000 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {isMedico ? 'Mis Estadísticas' : 'Reportes y Analítica'}
        </h1>
        <p className="text-gray-500 mt-1">
          {isMedico ? 'Rendimiento y métricas de tu consultorio' : 'Inteligencia de negocios y métricas clínicas'}
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Tipo de Reporte</label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medical">Desempeño Clínico</SelectItem>
                  <SelectItem value="financial">Financiero</SelectItem>
                  {!isMedico && <SelectItem value="commercial">Comercial</SelectItem>}
                  {!isMedico && <SelectItem value="hr">RRHH</SelectItem>}
                  {!isMedico && <SelectItem value="operational">Operativo</SelectItem>}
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
                  <SelectItem value="week">Esta Semana</SelectItem>
                  <SelectItem value="month">Este Mes</SelectItem>
                  <SelectItem value="quarter">Este Trimestre</SelectItem>
                  <SelectItem value="year">Este Año</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Global KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Ocupación</CardTitle>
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
            <CardTitle className="text-sm font-medium text-gray-600">Ingresos del Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{isMedico ? '$58,000' : '$2.4M'}</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm">{isMedico ? '+11% vs $52,000' : '+14% vs $2.1M'}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Satisfacción</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">4.5/5</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingUp className="w-4 h-4" />
              <p className="text-sm">+0.2 vs 4.3</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">No-shows</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">22%</p>
            <div className="flex items-center gap-1 text-green-600 mt-1">
              <TrendingDown className="w-4 h-4" />
              <p className="text-sm">-3% vs 25%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Ocupación Mensual</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={occupancyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} name="Ocupación %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ingresos por Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => `$${(value / 1000000).toFixed(1)}M`} />
                <Legend />
                <Bar dataKey="income" fill="#10b981" name="Ingresos" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{isMedico ? 'Servicios Más Solicitados' : 'Distribución por Especialidad'}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={specialtyData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {specialtyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Comparativo Trimestral</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={quarterlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis />
                <Tooltip formatter={(value: number) => isMedico ? `$${value.toLocaleString()}` : `$${(value / 1000000).toFixed(1)}M`} />
                <Bar dataKey="value" fill="#8b5cf6" name="Ingresos" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Predefined Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Reportes Predefinidos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Ocupación Mensual', description: 'Análisis de ocupación por día', show: true },
              { name: 'Desempeño Clínico', description: 'Evaluación de productividad', show: true },
              { name: 'Ingresos Históricos', description: 'Desglose financiero', show: true },
              { name: 'Satisfacción de Pacientes', description: 'Encuestas y reseñas', show: true },
              { name: 'Análisis de No-Shows', description: 'Tendencias de cancelaciones', show: true },
              { name: 'Morosidad de Inquilinos', description: 'Estado de pagos de rentas', show: !isMedico },
            ].filter(r => r.show).map((report, idx) => (
              <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <h4 className="font-medium mb-1">{report.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Exportar
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Table */}
      <Card>
        <CardHeader>
          <CardTitle>Datos Detallados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Fecha</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">Concepto</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Citas</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Ingresos</th>
                  <th className="px-4 py-3 text-right font-medium text-gray-700">Ocupación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { date: '18 Mar 2026', concept: 'Consultas Médicas', appointments: 24, income: 20400, occupancy: '85%' },
                  { date: '17 Mar 2026', concept: 'Consultas Médicas', appointments: 28, income: 23800, occupancy: '92%' },
                  { date: '16 Mar 2026', concept: 'Consultas Médicas', appointments: 20, income: 17000, occupancy: '78%' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{row.date}</td>
                    <td className="px-4 py-3">{row.concept}</td>
                    <td className="px-4 py-3 text-right">{row.appointments}</td>
                    <td className="px-4 py-3 text-right">${row.income.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right">{row.occupancy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

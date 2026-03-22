import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { AlertTriangle, Save, FileText, Activity, Pill, Clipboard } from 'lucide-react';

export default function MedicalConsultation() {
  const [vitalSigns, setVitalSigns] = useState({
    temperature: '36.5',
    bloodPressure: '120/80',
    weight: '75',
    height: '170',
  });

  const [consultation, setConsultation] = useState({
    reason: 'Dolor de cabeza persistente',
    diagnosis: '',
    treatment: '',
    notes: '',
  });

  return (
    <div className="p-6 space-y-6">
      {/* Patient Info Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Juan Pérez García</h1>
              <p className="text-gray-600">45 años • ID: PAC-001</p>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Alergias: Penicilina, Polen
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Última cita</p>
              <p className="font-medium">10 Mar 2026 - Cardiología</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Consultation Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - History */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Historial Rápido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs font-medium text-gray-600 mb-1">Últimos Diagnósticos</p>
                <div className="space-y-1">
                  <p className="text-sm">• Hipertensión (5 Mar)</p>
                  <p className="text-sm">• Gripe común (10 Feb)</p>
                  <p className="text-sm">• Gastritis (20 Ene)</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-600 mb-1">Medicamentos Actuales</p>
                <div className="space-y-1">
                  <p className="text-sm">• Enalapril 10mg</p>
                  <p className="text-sm">• Omeprazol 20mg</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-600 mb-1">Alergias</p>
                <div className="space-y-1">
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 text-xs">
                    Penicilina
                  </Badge>
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 text-xs ml-1">
                    Polen
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vital Signs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Signos Vitales</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="temp" className="text-xs">Temperatura (°C)</Label>
                <Input
                  id="temp"
                  type="number"
                  step="0.1"
                  value={vitalSigns.temperature}
                  onChange={(e) => setVitalSigns({ ...vitalSigns, temperature: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="bp" className="text-xs">Presión Arterial</Label>
                <Input
                  id="bp"
                  value={vitalSigns.bloodPressure}
                  onChange={(e) => setVitalSigns({ ...vitalSigns, bloodPressure: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="weight" className="text-xs">Peso (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={vitalSigns.weight}
                  onChange={(e) => setVitalSigns({ ...vitalSigns, weight: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="height" className="text-xs">Talla (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={vitalSigns.height}
                  onChange={(e) => setVitalSigns({ ...vitalSigns, height: e.target.value })}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Center Column - Current Consultation */}
        <div className="lg:col-span-6 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Consulta Actual</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="reason">Motivo de Consulta</Label>
                <Textarea
                  id="reason"
                  value={consultation.reason}
                  onChange={(e) => setConsultation({ ...consultation, reason: e.target.value })}
                  rows={2}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="diagnosis">Diagnóstico (CIE-10)</Label>
                <Input
                  id="diagnosis"
                  placeholder="Buscar diagnóstico..."
                  value={consultation.diagnosis}
                  onChange={(e) => setConsultation({ ...consultation, diagnosis: e.target.value })}
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">Comienza a escribir para autocompletar</p>
              </div>

              <div>
                <Label htmlFor="treatment">Tratamiento</Label>
                <Textarea
                  id="treatment"
                  value={consultation.treatment}
                  onChange={(e) => setConsultation({ ...consultation, treatment: e.target.value })}
                  rows={3}
                  placeholder="Describe el tratamiento prescrito..."
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="notes">Notas de Evolución</Label>
                <Textarea
                  id="notes"
                  value={consultation.notes}
                  onChange={(e) => setConsultation({ ...consultation, notes: e.target.value })}
                  rows={4}
                  placeholder="Observaciones adicionales sobre la consulta..."
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Tabs */}
          <Tabs defaultValue="recetas">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="recetas">Recetas Activas</TabsTrigger>
              <TabsTrigger value="estudios">Estudios</TabsTrigger>
              <TabsTrigger value="proximas">Próximas Citas</TabsTrigger>
            </TabsList>

            <TabsContent value="recetas" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="font-medium text-sm">Enalapril 10mg</p>
                      <p className="text-xs text-gray-600">Cada 12 horas • 30 días</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="font-medium text-sm">Omeprazol 20mg</p>
                      <p className="text-xs text-gray-600">Cada 24 horas • 30 días</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="estudios" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-sm text-gray-500 text-center">No hay estudios solicitados</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="proximas" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-sm text-gray-500 text-center">No hay citas programadas</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Quick Actions */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Acciones Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <Pill className="w-4 h-4 mr-2" />
                Nueva Receta
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Activity className="w-4 h-4 mr-2" />
                Solicitar Estudio
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Incapacidad
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Clipboard className="w-4 h-4 mr-2" />
                Referencia
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Recetas Recientes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <button className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm">
                Gripe común (3 medicamentos)
              </button>
              <button className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm">
                Gastritis (2 medicamentos)
              </button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Plantillas Frecuentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <button className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm">
                Consulta General
              </button>
              <button className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm">
                Hipertensión
              </button>
              <button className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm">
                Diabetes
              </button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-7xl mx-auto flex justify-end gap-3">
          <Button variant="outline">Cancelar</Button>
          <Button variant="outline">
            <Save className="w-4 h-4 mr-2" />
            Guardar Borrador
          </Button>
          <Button>
            Finalizar Consulta
          </Button>
        </div>
      </div>
    </div>
  );
}

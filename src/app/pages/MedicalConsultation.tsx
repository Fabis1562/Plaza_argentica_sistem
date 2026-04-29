import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { AlertTriangle, Save, FileText, Activity, Pill, Clipboard, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useNavigate } from 'react-router';

export default function MedicalConsultation() {
  const navigate = useNavigate();
  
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

  // Modal States
  const [showStudyModal, setShowStudyModal] = useState(false);
  const [showSickLeaveModal, setShowSickLeaveModal] = useState(false);
  const [showReferenceModal, setShowReferenceModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [diagnosisQuery, setDiagnosisQuery] = useState('');

  const showSuccessAndClose = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    setSuccessMessage('Operación guardada exitosamente en el expediente del paciente.');
    setTimeout(() => {
      setSuccessMessage('');
      setter(false);
    }, 3000);
  };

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

              <div className="relative">
                <Label htmlFor="diagnosis">Diagnóstico (CIE-10)</Label>
                <Input
                  id="diagnosis"
                  placeholder="Buscar diagnóstico..."
                  value={diagnosisQuery}
                  onChange={(e) => setDiagnosisQuery(e.target.value)}
                  className="mt-1"
                />
                
                {diagnosisQuery.length > 2 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-40 overflow-y-auto">
                    {['J00 - Resfriado común', 'I10 - Hipertensión esencial', 'K29 - Gastritis y duodenitis'].map((diag, i) => (
                      <div 
                        key={i} 
                        className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                        onClick={() => { setConsultation({...consultation, diagnosis: diag}); setDiagnosisQuery(diag); }}
                      >
                        {diag}
                      </div>
                    ))}
                  </div>
                )}
                
                <p className="text-xs text-gray-500 mt-1">Busca en nuestro catálogo CIE-10 actualizado.</p>
              </div>

              <div>
                <Label htmlFor="notes">Notas de Evolución (SOAP)</Label>
                <Textarea
                  id="notes"
                  value={consultation.notes}
                  onChange={(e) => setConsultation({ ...consultation, notes: e.target.value })}
                  rows={6}
                  placeholder="Subjetivo, Objetivo, Análisis, Plan..."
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
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="estudios" className="mt-4">
              <Card><CardContent className="pt-6"><p className="text-sm text-gray-500 text-center">No hay estudios recientes.</p></CardContent></Card>
            </TabsContent>
            <TabsContent value="proximas" className="mt-4">
              <Card><CardContent className="pt-6"><p className="text-sm text-gray-500 text-center">No hay citas programadas urgentes.</p></CardContent></Card>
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
              <Button className="w-full justify-start border-blue-200 hover:bg-blue-50 text-blue-700" variant="outline" onClick={() => navigate('/prescriptions')}>
                <Pill className="w-4 h-4 mr-2" />
                Prescribir Receta
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => setShowStudyModal(true)}>
                <Activity className="w-4 h-4 mr-2" />
                Solicitar Estudio
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => setShowSickLeaveModal(true)}>
                <FileText className="w-4 h-4 mr-2" />
                Incapacidad Médica
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => setShowReferenceModal(true)}>
                <Clipboard className="w-4 h-4 mr-2" />
                Emitir Referencia
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Plantillas Frecuentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <button className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm text-gray-700 border border-transparent hover:border-gray-200">
                Consulta General de Rutina
              </button>
              <button className="w-full text-left p-2 hover:bg-gray-50 rounded text-sm text-gray-700 border border-transparent hover:border-gray-200">
                Seguimiento Hipertensión
              </button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <div className="max-w-7xl mx-auto flex justify-end gap-3 px-6">
          <Button variant="outline" onClick={() => navigate('/dashboard')}>Cancelar</Button>
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            <Save className="w-4 h-4 mr-2" />
            Guardar Borrador
          </Button>
          <Button onClick={() => navigate('/dashboard')} className="bg-blue-600 hover:bg-blue-700">
            Finalizar Consulta
          </Button>
        </div>
      </div>

      {/* --- MODALS --- */}

      <Dialog open={showStudyModal} onOpenChange={(open) => { setShowStudyModal(open); setSuccessMessage(''); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Solicitar Estudio Médico</DialogTitle>
            <DialogDescription>Genera una orden para laboratorio o imagenología.</DialogDescription>
          </DialogHeader>
          {successMessage ? (
             <div className="p-4 bg-green-50 text-green-800 rounded-lg flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-600" />{successMessage}</div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label>Tipo de Estudio</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Seleccione el estudio" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sangre">Biometría Hemática</SelectItem>
                    <SelectItem value="quimica">Química Sanguínea</SelectItem>
                    <SelectItem value="rayos">Rayos X de Tórax</SelectItem>
                    <SelectItem value="electro">Electrocardiograma</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Indicaciones / Sospecha Clínica</Label>
                <Textarea placeholder="Ej. Descartar anemia..." />
              </div>
              <Button className="w-full" onClick={() => showSuccessAndClose(setShowStudyModal)}>Crear Orden de Estudio</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showSickLeaveModal} onOpenChange={(open) => { setShowSickLeaveModal(open); setSuccessMessage(''); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Emitir Incapacidad</DialogTitle>
          </DialogHeader>
          {successMessage ? (
             <div className="p-4 bg-green-50 text-green-800 rounded-lg flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-600" />{successMessage}</div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Fecha de Inicio</Label><Input type="date" /></div>
                <div><Label>Días de Incapacidad</Label><Input type="number" defaultValue="1" min="1" /></div>
              </div>
              <div>
                <Label>Justificación Clínica</Label>
                <Textarea placeholder="Reposo absoluto por cuadro viral agudo..." />
              </div>
              <Button className="w-full" onClick={() => showSuccessAndClose(setShowSickLeaveModal)}>Generar Incapacidad PDF</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showReferenceModal} onOpenChange={(open) => { setShowReferenceModal(open); setSuccessMessage(''); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Referencia a Especialista</DialogTitle>
          </DialogHeader>
          {successMessage ? (
             <div className="p-4 bg-green-50 text-green-800 rounded-lg flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-600" />{successMessage}</div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label>Especialidad Requerida</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Seleccione Especialidad" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="neuro">Neurología</SelectItem>
                    <SelectItem value="derma">Dermatología</SelectItem>
                    <SelectItem value="trauma">Traumatología</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Motivo de la Derivación</Label>
                <Textarea placeholder="Se deriva paciente para valoración por especialista debido a..." />
              </div>
              <Button className="w-full" onClick={() => showSuccessAndClose(setShowReferenceModal)}>Emitir Hoja de Referencia</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

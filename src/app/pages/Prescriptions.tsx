import { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Search, Plus, Trash2, Download, Send, Eye, QrCode, Printer, CheckCircle2, Save } from 'lucide-react';
import { Badge } from '../components/ui/badge';

export default function Prescriptions() {
  const { user } = useAuth();
  const isPatient = user?.role === 'paciente';

  const [selectedPatient, setSelectedPatient] = useState('1');
  const [successMsg, setSuccessMsg] = useState('');

  const [medications, setMedications] = useState<any[]>([
    { id: 1, name: 'Paracetamol 500mg', dose: '1 tableta', frequency: 'cada 8 horas', duration: '5 días', instructions: 'Tomar con alimentos' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  // Simulating fetching history based on patient
  const patientHistory: Record<string, any[]> = {
    '1': [
      { date: '10 Ene 2026', meds: 'Amoxicilina 500mg, Ibuprofeno' },
      { date: '15 Feb 2026', meds: 'Enalapril 10mg' }
    ],
    '2': [
      { date: '01 Mar 2026', meds: 'Metformina 850mg' }
    ],
    '3': []
  };

  const addMedication = () => {
    setMedications([...medications, {
      id: Date.now(),
      name: '',
      dose: '',
      frequency: '',
      duration: '',
      instructions: '',
    }]);
  };

  const removeMedication = (id: number) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  const currentHistory = patientHistory[selectedPatient] || [];

  return (
    <div className="p-6 space-y-6 print:p-0 print:space-y-0">
      
      {/* Hide headers when printing */}
      <div className="flex items-center justify-between print:hidden">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isPatient ? 'Mis Recetas Médicas' : 'Prescripción Electrónica'}
          </h1>
          <p className="text-gray-500 mt-1">
            {isPatient ? 'Historial y previsualización de tus recetas' : 'Sistema integrado de recetas médicas y dispensación'}
          </p>
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-6 ${isPatient ? 'max-w-3xl mx-auto' : 'lg:grid-cols-3'} print:block print:w-full`}>
        
        {/* Left - Prescription Form (HIDDEN FOR PATIENTS AND HIDDEN WHEN PRINTING) */}
        {!isPatient && (
          <div className="lg:col-span-2 space-y-6 print:hidden">
            <Card>
              <CardHeader>
                <CardTitle>Información del Paciente</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Paciente</Label>
                    <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Seleccionar paciente" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Juan Pérez García</SelectItem>
                        <SelectItem value="2">María García López</SelectItem>
                        <SelectItem value="3">Carlos Martínez</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Fecha de Emisión</Label>
                    <Input type="date" className="mt-1" defaultValue={new Date().toISOString().split('T')[0]} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Búsqueda de Medicamentos (Catálogo Vademécum)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Buscar medicamento activo o comercial..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  {searchQuery && (
                    <div className="border border-gray-200 rounded-lg divide-y max-h-40 overflow-y-auto">
                      {[
                        { name: 'Paracetamol 500mg', generic: true, brand: 'Tempra' },
                        { name: 'Ibuprofeno 400mg', generic: true, brand: 'Advil' },
                        { name: 'Amoxicilina 500mg', generic: true, brand: 'Amoxil' },
                        { name: 'Omeprazol 20mg', generic: true, brand: 'Losec' },
                        { name: 'Losartán 50mg', generic: true, brand: 'Cozaar' }
                      ].map((med, idx) => (
                        <button
                          key={idx}
                          className="w-full text-left p-3 hover:bg-blue-50 flex items-center justify-between transition-colors"
                          onClick={() => {
                            setMedications([...medications, {
                              id: Date.now(),
                              name: `${med.name} (${med.brand ? med.brand : 'Genérico'})`,
                              dose: '',
                              frequency: '',
                              duration: '',
                              instructions: '',
                            }]);
                            setSearchQuery('');
                          }}
                        >
                          <div>
                            <p className="font-medium text-sm text-gray-900">{med.name}</p>
                            <p className="text-xs text-gray-500">{med.generic ? 'Genérico Intercambiable' : 'Patente'} • Disponible en farmacia de torre</p>
                          </div>
                          <Plus className="w-5 h-5 text-blue-600 bg-blue-100 p-1 rounded-full" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Medicamentos a Prescribir</CardTitle>
                <Button onClick={addMedication} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Manual
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {medications.map((med, idx) => (
                    <div key={med.id} className="border border-gray-200 rounded-lg p-4 space-y-3 bg-gray-50">
                      <div className="flex items-start justify-between">
                        <p className="font-bold text-gray-800">Medicamento {idx + 1}</p>
                        <Button variant="ghost" size="sm" onClick={() => removeMedication(med.id)} className="hover:bg-red-100">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="col-span-2 lg:col-span-1">
                          <Label className="text-xs">Nombre</Label>
                          <Input value={med.name} onChange={(e) => { const u = [...medications]; u[idx].name = e.target.value; setMedications(u); }} className="mt-1 bg-white" />
                        </div>
                        <div>
                          <Label className="text-xs">Dosis</Label>
                          <Input value={med.dose} onChange={(e) => { const u = [...medications]; u[idx].dose = e.target.value; setMedications(u); }} placeholder="Ej: 1 tableta" className="mt-1 bg-white" />
                        </div>
                        <div>
                          <Label className="text-xs">Frecuencia</Label>
                          <Select value={med.frequency} onValueChange={(v) => { const u = [...medications]; u[idx].frequency = v; setMedications(u); }}>
                            <SelectTrigger className="mt-1 bg-white"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="cada 4 horas">Cada 4 horas</SelectItem>
                              <SelectItem value="cada 6 horas">Cada 6 horas</SelectItem>
                              <SelectItem value="cada 8 horas">Cada 8 horas</SelectItem>
                              <SelectItem value="cada 12 horas">Cada 12 horas</SelectItem>
                              <SelectItem value="cada 24 horas">Cada 24 horas</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-xs">Duración (días)</Label>
                          <Input type="number" value={med.duration} onChange={(e) => { const u = [...medications]; u[idx].duration = e.target.value; setMedications(u); }} className="mt-1 bg-white" />
                        </div>
                      </div>
                      <div>
                        <Label className="text-xs">Indicaciones Especiales (Dieta, administración)</Label>
                        <Textarea value={med.instructions} onChange={(e) => { const u = [...medications]; u[idx].instructions = e.target.value; setMedications(u); }} rows={2} className="mt-1 bg-white" placeholder="Instrucciones adicionales..." />
                      </div>
                    </div>
                  ))}
                  {medications.length === 0 && (
                    <div className="text-center py-8 text-gray-500 border-2 border-dashed rounded-lg bg-gray-50">
                      <p>La receta está vacía</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Historial de Recetas */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Historial de Recetas del Paciente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {currentHistory.length > 0 ? currentHistory.map((hist, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div>
                        <p className="font-medium text-sm text-gray-900">{hist.date}</p>
                        <p className="text-xs text-gray-600">{hist.meds}</p>
                      </div>
                      <Button variant="ghost" size="sm" className="text-blue-600"><Eye className="w-4 h-4 mr-2"/> Ver</Button>
                    </div>
                  )) : (
                    <p className="text-sm text-gray-500 text-center py-4">No hay historial previo para este paciente.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Right - Preview (or Full Width if patient) */}
        <div className="space-y-6 print:space-y-0 print:w-full">
          <Card className={`print:shadow-none print:border-none ${isPatient ? 'shadow-lg border-blue-100' : ''}`}>
            {/* The title shouldn't print, only the ticket/receipt content */}
            <CardHeader className="print:hidden">
              <CardTitle className="text-sm">Previsualización Oficial de Receta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 print:p-0">
              {/* THIS DIV IS WHAT BECOMES THE FULL PAGE IN PRINT */}
              <div className="relative bg-white p-8 rounded-lg border border-gray-200 min-h-[500px] print:border-none print:min-h-screen">
                
                {/* WATERMARK FOR PATIENTS - Only patient sees NO VALIDA */}
                {isPatient && (
                  <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-10">
                    <p className="text-5xl font-black text-red-600 border-[10px] border-red-600 p-6 rounded-xl transform -rotate-45 text-center leading-none">
                      RECETA NO VÁLIDA<br/>PARA SURTIRSE
                    </p>
                  </div>
                )}

                {/* Prescription Preview Content */}
                <div className="relative z-10 space-y-6">
                  {/* Header / Logo */}
                  <div className="text-center border-b-2 border-blue-900 pb-6 flex items-center justify-between">
                    <div className="text-left w-1/3">
                       <h3 className="font-black text-2xl text-blue-900 tracking-tight">TORRE</h3>
                       <h3 className="font-black text-2xl text-blue-500 tracking-tighter -mt-2">ARGÉNTICA</h3>
                    </div>
                    <div className="w-2/3 text-right">
                       <p className="font-bold text-lg text-gray-900">{user?.name || 'Médico Titular'}</p>
                       <p className="text-sm text-gray-600 font-medium">Medicina General - Céd. Prof. 1234567</p>
                       <p className="text-xs text-gray-500">Av. Las Palmas 500, Consultorio 4A, Torre A</p>
                       <p className="text-xs text-gray-500">Tel: (55) 1234-5678</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-end bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div>
                      <p className="text-sm"><strong>Paciente:</strong> {selectedPatient === '1' ? 'Juan Pérez García' : selectedPatient === '2' ? 'María García López' : 'Carlos Martínez'}</p>
                      <p className="text-sm"><strong>Edad:</strong> 45 años</p>
                      <p className="text-sm mt-1"><strong>Diagnóstico:</strong> Infección respiratoria aguda</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm"><strong>Fecha:</strong> {new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      <p className="text-sm"><strong>Folio:</strong> REC-{Math.floor(Math.random() * 10000)}</p>
                    </div>
                  </div>

                  <div className="pt-4 min-h-[300px]">
                    <h2 className="text-2xl font-serif text-blue-900 mb-6 italic">Rx</h2>
                    <div className="space-y-5">
                      {medications.map((med, idx) => (
                        <div key={med.id} className="text-sm pb-3 border-b border-dashed border-gray-200 last:border-0">
                          <p className="font-bold text-base text-gray-900">{idx + 1}. {med.name || '[Medicamento sin nombre]'}</p>
                          <div className="pl-4 mt-1 space-y-1">
                            <p className="text-gray-800">
                              Tomar <span className="font-semibold">{med.dose || 'XXX'}</span> cada <span className="font-semibold">{med.frequency || 'XXX'}</span> por <span className="font-semibold">{med.duration || 'XXX'} días</span>.
                            </p>
                            {med.instructions && <p className="text-gray-600 bg-gray-50 inline-block p-1 rounded">Indicaciones extra: {med.instructions}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer / QR / Firma */}
                  <div className="pt-8 flex items-end justify-between border-t mt-auto">
                    <div className="w-24 h-24 bg-white border border-gray-300 rounded flex flex-col items-center justify-center shadow-sm">
                      <QrCode className="w-16 h-16 text-gray-800" />
                      <span className="text-[8px] mt-1 text-gray-400">Validar Folio</span>
                    </div>
                    <div className="text-center w-64">
                      <div className="border-b border-black mb-2 h-16 relative">
                        {/* Mock Signature line */}
                         <span className="absolute bottom-1 left-0 right-0 font-cursive text-3xl text-blue-800 opacity-60 transform -rotate-6">Firma Médico</span>
                      </div>
                      <p className="text-xs font-bold text-gray-900">{user?.name || 'Dr. Médico'}</p>
                      <p className="text-[10px] text-gray-500">Firma Autógrafa / Electrónica</p>
                    </div>
                  </div>

                </div>
              </div>

              {!isPatient && (
                <div className="space-y-2 print:hidden">
                  <Badge variant="outline" className="w-full justify-center py-2 bg-blue-50 text-blue-700">
                    Total: {medications.length} medicamento(s) en la receta
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Acción buttons to hide on print */}
          <Card className="print:hidden">
            <CardHeader>
              <CardTitle className="text-sm">Acciones de Emisión</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {successMsg && (
                <div className="p-3 bg-green-50 text-green-700 text-sm font-medium rounded-lg flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4"/> {successMsg}
                </div>
              )}
              
              {isPatient ? (
                <>
                  <Button className="w-full justify-start h-12 text-base" variant="default" onClick={handlePrint}>
                    <Download className="w-5 h-5 mr-3" />
                    Descargar Copia (No Válida)
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    className="w-full justify-start h-12 text-base bg-blue-600 hover:bg-blue-700"
                    onClick={() => { setSuccessMsg('Receta validada y sellada exitosamente.'); }}
                  > 
                    <Save className="w-5 h-5 mr-3" /> Firmar y Guardar Receta 
                  </Button>
                  <Button className="w-full justify-start" variant="outline" onClick={handlePrint}> 
                    <Printer className="w-4 h-4 mr-2 text-gray-600" /> Imprimir con Formato Oficial
                  </Button>
                  <Button className="w-full justify-start" variant="outline"> 
                    <Send className="w-4 h-4 mr-2 text-gray-600" /> Enviar directo a Farmacia de Torre
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

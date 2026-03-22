import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Search, Plus, Trash2, Download, Send, Eye, QrCode } from 'lucide-react';
import { Badge } from '../components/ui/badge';

export default function Prescriptions() {
  const [medications, setMedications] = useState<any[]>([
    { id: 1, name: 'Paracetamol 500mg', dose: '1 tableta', frequency: 'cada 8 horas', duration: '5 días', instructions: 'Tomar con alimentos' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');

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

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Prescripción Electrónica</h1>
          <p className="text-gray-500 mt-1">Sistema integrado de recetas médicas</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left - Prescription Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Información del Paciente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Paciente</Label>
                  <Select>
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
                  <Label>Fecha</Label>
                  <Input type="date" className="mt-1" defaultValue="2026-03-18" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medication Search */}
          <Card>
            <CardHeader>
              <CardTitle>Búsqueda de Medicamentos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Buscar medicamento por nombre..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {searchQuery && (
                  <div className="border border-gray-200 rounded-lg divide-y max-h-40 overflow-y-auto">
                    {['Paracetamol 500mg', 'Ibuprofeno 400mg', 'Amoxicilina 500mg', 'Omeprazol 20mg'].map((med, idx) => (
                      <button
                        key={idx}
                        className="w-full text-left p-3 hover:bg-gray-50 flex items-center justify-between"
                        onClick={() => {
                          setMedications([...medications, {
                            id: Date.now(),
                            name: med,
                            dose: '',
                            frequency: '',
                            duration: '',
                            instructions: '',
                          }]);
                          setSearchQuery('');
                        }}
                      >
                        <div>
                          <p className="font-medium text-sm">{med}</p>
                          <p className="text-xs text-gray-500">Genérico • $45.00 • Disponible</p>
                        </div>
                        <Plus className="w-4 h-4 text-blue-600" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Medications List */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Medicamentos Prescritos</CardTitle>
              <Button onClick={addMedication} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Agregar
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {medications.map((med, idx) => (
                  <div key={med.id} className="border border-gray-200 rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <p className="font-medium">Medicamento {idx + 1}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMedication(med.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs">Medicamento</Label>
                        <Input
                          value={med.name}
                          onChange={(e) => {
                            const updated = [...medications];
                            updated[idx].name = e.target.value;
                            setMedications(updated);
                          }}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Dosis</Label>
                        <Input
                          value={med.dose}
                          onChange={(e) => {
                            const updated = [...medications];
                            updated[idx].dose = e.target.value;
                            setMedications(updated);
                          }}
                          placeholder="Ej: 1 tableta"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Frecuencia</Label>
                        <Select
                          value={med.frequency}
                          onValueChange={(value) => {
                            const updated = [...medications];
                            updated[idx].frequency = value;
                            setMedications(updated);
                          }}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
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
                        <Input
                          type="number"
                          value={med.duration}
                          onChange={(e) => {
                            const updated = [...medications];
                            updated[idx].duration = e.target.value;
                            setMedications(updated);
                          }}
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs">Indicaciones Especiales</Label>
                      <Textarea
                        value={med.instructions}
                        onChange={(e) => {
                          const updated = [...medications];
                          updated[idx].instructions = e.target.value;
                          setMedications(updated);
                        }}
                        rows={2}
                        className="mt-1"
                        placeholder="Instrucciones adicionales..."
                      />
                    </div>
                  </div>
                ))}

                {medications.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p>No hay medicamentos agregados</p>
                    <Button onClick={addMedication} variant="outline" className="mt-2">
                      <Plus className="w-4 h-4 mr-2" />
                      Agregar primer medicamento
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right - Preview */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Previsualización de Receta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 min-h-[400px]">
                {/* Prescription Preview */}
                <div className="space-y-3">
                  <div className="text-center border-b pb-3">
                    <h3 className="font-bold text-sm">Plaza Argentina Salud</h3>
                    <p className="text-xs text-gray-600">Receta Médica Electrónica</p>
                  </div>

                  <div className="space-y-1 text-xs">
                    <p><strong>Paciente:</strong> Juan Pérez García</p>
                    <p><strong>Fecha:</strong> 18 de Marzo 2026</p>
                    <p><strong>Médico:</strong> Dr. Carlos Martínez</p>
                  </div>

                  <div className="border-t pt-3">
                    <p className="text-xs font-semibold mb-2">Prescripción:</p>
                    <div className="space-y-2">
                      {medications.map((med, idx) => (
                        <div key={med.id} className="text-xs">
                          <p className="font-medium">{idx + 1}. {med.name || 'Medicamento'}</p>
                          {med.dose && <p className="text-gray-600 ml-3">Dosis: {med.dose}</p>}
                          {med.frequency && <p className="text-gray-600 ml-3">Frecuencia: {med.frequency}</p>}
                          {med.duration && <p className="text-gray-600 ml-3">Duración: {med.duration} días</p>}
                          {med.instructions && <p className="text-gray-600 ml-3 italic">{med.instructions}</p>}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-3 flex justify-center">
                    <div className="w-24 h-24 bg-white border border-gray-300 rounded flex items-center justify-center">
                      <QrCode className="w-16 h-16 text-gray-400" />
                    </div>
                  </div>

                  <div className="border-t pt-2 text-center">
                    <p className="text-xs text-gray-500">Firma Digital</p>
                    <p className="text-xs font-medium">Dr. Carlos Martínez</p>
                    <p className="text-xs text-gray-500">Cédula Prof: 1234567</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Badge variant="outline" className="w-full justify-center py-2">
                  Total: {medications.length} medicamento(s)
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Acciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start">
                Guardar Receta
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Send className="w-4 h-4 mr-2" />
                Enviar a Farmacia
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Descargar PDF
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Compartir con Paciente
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Search, Book, Users, FileText, Video, MessageCircle, HelpCircle, Activity, Keyboard } from 'lucide-react';

export default function Help() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const roleBasedHelp = {
    paciente: [
      { title: 'Cómo agendar una cita', category: 'Citas', icon: 'book' },
      { title: 'Ver mi historial médico', category: 'Expediente', icon: 'file' },
      { title: 'Descargar recetas', category: 'Recetas', icon: 'file' },
    ],
    medico: [
      { title: 'Crear una consulta', category: 'Consultas', icon: 'book' },
      { title: 'Prescribir medicamentos', category: 'Recetas', icon: 'file' },
      { title: 'Gestionar agenda', category: 'Citas', icon: 'calendar' },
    ],
    recepcionista: [
      { title: 'Registrar llegada de paciente', category: 'Citas', icon: 'book' },
      { title: 'Procesar pagos', category: 'Finanzas', icon: 'dollar' },
      { title: 'Confirmar citas', category: 'Citas', icon: 'calendar' },
    ],
    admin: [
      { title: 'Configurar usuarios', category: 'Administración', icon: 'users' },
      { title: 'Ver reportes financieros', category: 'Reportes', icon: 'chart' },
      { title: 'Gestionar inquilinos', category: 'Inquilinos', icon: 'building' },
    ],
  };

  const contextSuggestions = user ? roleBasedHelp[user.role] || [] : [];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Centro de Ayuda y Soporte</h1>
        <p className="text-gray-500 mt-1">Encuentra ayuda sobre cualquier funcionalidad</p>
      </div>

      {/* Prominent Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="¿Qué necesitas ayuda para hacer hoy?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg"
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Busca tutoriales, guías rápidas o contacta con soporte
          </p>
        </CardContent>
      </Card>

      {/* Context-based Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle>Sugerencias para {user?.role === 'paciente' ? 'Pacientes' :
            user?.role === 'medico' ? 'Médicos' :
              user?.role === 'recepcionista' ? 'Recepcionistas' :
                'Administradores'}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contextSuggestions.map((suggestion, idx) => (
              <button
                key={idx}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Book className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{suggestion.title}</p>
                    <Badge variant="outline" className="mt-1 text-xs">{suggestion.category}</Badge>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Help Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(!user || user.role === 'paciente') && (
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Para Pacientes</CardTitle>
                  <p className="text-sm text-gray-500">Guías de uso básico</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-gray-700">• Cómo agendar citas</p>
                <p className="text-sm text-gray-700">• Ver mi historial médico</p>
                <p className="text-sm text-gray-700">• Gestionar pagos</p>
                <p className="text-sm text-gray-700">• Descargar recetas</p>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4">
                Ver todas las guías
              </Button>
            </CardContent>
          </Card>
        )}

        {(!user || user.role === 'medico') && (
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Para Médicos</CardTitle>
                  <p className="text-sm text-gray-500">Documentación clínica</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-gray-700">• Realizar consultas</p>
                <p className="text-sm text-gray-700">• Prescribir medicamentos</p>
                <p className="text-sm text-gray-700">• Gestionar expedientes</p>
                <p className="text-sm text-gray-700">• Solicitar estudios</p>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4">
                Ver todas las guías
              </Button>
            </CardContent>
          </Card>
        )}

        {(!user || user.role === 'admin' || user.role === 'recepcionista') && (
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Para Administrativos</CardTitle>
                  <p className="text-sm text-gray-500">Gestión y reportes</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-gray-700">• Configurar el sistema</p>
                <p className="text-sm text-gray-700">• Generar reportes</p>
                <p className="text-sm text-gray-700">• Gestionar usuarios</p>
                <p className="text-sm text-gray-700">• Administrar inquilinos</p>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4">
                Ver todas las guías
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Tutorials and FAQs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="w-5 h-5" />
              Videos Tutoriales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { title: 'Introducción a Torre Argentica ', duration: '5:30', role: 'all' },
                { title: 'Cómo agendar tu cita', duration: '8:15', role: 'paciente' },
                { title: 'Uso del calendario de citas', duration: '8:15', role: 'medico' },
                { title: 'Generación de reportes financieros', duration: '6:45', role: 'admin' },
                { title: 'Gestión de pacientes', duration: '10:20', role: 'recepcionista' },
                { title: 'Gestión de expedientes médicos', duration: '10:20', role: 'medico' },
              ].filter(v => v.role === 'all' || !user || v.role === user.role).map((video, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                  <div className="w-16 h-12 bg-gray-300 rounded flex items-center justify-center">
                    <Video className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{video.title}</p>
                    <p className="text-xs text-gray-500">{video.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5" />
              Preguntas Frecuentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                {q: '¿Cómo recupero mi contraseña?', role: 'all'},
                {q: '¿Puedo cancelar una cita?', role: 'paciente'},
                {q: '¿Cómo descargo mis recetas?', role: 'paciente'},
                {q: '¿Dónde veo el historial de pagos?', role: 'admin'},
                {q: '¿Cómo agrego un nuevo paciente al sistema?', role: 'recepcionista'},
                {q: '¿Cómo prescribo un nuevo medicamento?', role: 'medico'},
              ].filter(f => f.role === 'all' || !user || f.role === user.role).map((faq, idx) => (
                <button
                  key={idx}
                  className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <p className="text-sm font-medium text-gray-900">{faq.q}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Keyboard Shortcuts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Keyboard className="w-5 h-5" />
            Atajos de Teclado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { keys: 'Ctrl + K', action: 'Búsqueda rápida' },
              { keys: 'Ctrl + N', action: 'Nueva cita' },
              { keys: 'Ctrl + P', action: 'Imprimir' },
              { keys: 'Ctrl + S', action: 'Guardar' },
              { keys: 'Esc', action: 'Cerrar modal' },
              { keys: 'Ctrl + /', action: 'Ver atajos' },
            ].map((shortcut, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">{shortcut.action}</span>
                <Badge variant="outline" className="font-mono text-xs">
                  {shortcut.keys}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Live Support */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <MessageCircle className="w-5 h-5" />
              Chat con Soporte Técnico
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-blue-800 mb-4">
              Nuestro equipo está disponible de Lunes a Viernes, 9:00 AM - 6:00 PM
            </p>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Iniciar Chat en Vivo
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-900">
              <Activity className="w-5 h-5" />
              Estado del Sistema
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-800">Uptime</span>
                <Badge className="bg-green-600">99.9%</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-800">Último mantenimiento</span>
                <span className="text-sm text-green-700">15 Mar 2026</span>
              </div>
            </div>
            <Button variant="outline" className="w-full border-green-600 text-green-700 hover:bg-green-50">
              Reportar Problema
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Documentation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Book className="w-5 h-5" />
            Manuales de Usuario
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Manual de Paciente', pages: 25, format: 'PDF', role: 'paciente' },
              { title: 'Manual de Médico', pages: 58, format: 'PDF', role: 'medico' },
              { title: 'Manual de Recepcionista', pages: 42, format: 'PDF', role: 'recepcionista' },
              { title: 'Manual de Administrador', pages: 95, format: 'PDF', role: 'admin' },
            ].filter(m => !user || m.role === user.role).map((manual, idx) => (
              <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded bg-red-100 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{manual.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{manual.pages} páginas • {manual.format}</p>
                    <Button variant="outline" size="sm" className="w-full mt-3">
                      Descargar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

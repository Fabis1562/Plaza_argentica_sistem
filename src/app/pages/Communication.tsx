import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Textarea } from '../components/ui/textarea';
import { TrendingUp, MessageCircle, Star, Send, Calendar } from 'lucide-react';

export default function Communication() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Comunicación y Marketing</h1>
        <p className="text-gray-500 mt-1">Gestión de redes sociales y comunicados</p>
      </div>

      {/* Social Media Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Facebook</span>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                Activo
              </Badge>
            </div>
            <p className="text-2xl font-bold">2,450</p>
            <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
              <TrendingUp className="w-4 h-4" />
              <span>+12% este mes</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Instagram</span>
              <Badge variant="outline" className="bg-pink-50 text-pink-700 border-pink-200">
                Activo
              </Badge>
            </div>
            <p className="text-2xl font-bold">1,820</p>
            <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
              <TrendingUp className="w-4 h-4" />
              <span>+18% este mes</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Reseñas Google</span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">4.7</span>
              </div>
            </div>
            <p className="text-2xl font-bold">156</p>
            <p className="text-sm text-gray-600 mt-1">reseñas totales</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Mensajes Pendientes</span>
              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                8 nuevos
              </Badge>
            </div>
            <p className="text-2xl font-bold">15</p>
            <p className="text-sm text-gray-600 mt-1">respuesta prom: 2h</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="publicaciones">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="publicaciones">Publicaciones</TabsTrigger>
          <TabsTrigger value="mensajes">Mensajes</TabsTrigger>
          <TabsTrigger value="campanas">Campañas</TabsTrigger>
          <TabsTrigger value="comunidad">Comunidad</TabsTrigger>
          <TabsTrigger value="reglamentos">Reglamentos</TabsTrigger>
        </TabsList>

        <TabsContent value="publicaciones" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Nueva Publicación</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea placeholder="¿Qué quieres compartir hoy?" rows={5} />
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Agregar Imagen</Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    Programar
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Publicar en:</span>
                  <Badge variant="outline">Facebook</Badge>
                  <Badge variant="outline">Instagram</Badge>
                </div>
                <Button className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Publicar Ahora
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Publicaciones Recientes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: '16 Mar 2026', content: 'Nuevos horarios de atención...', likes: 45, comments: 8, platform: 'Facebook' },
                  { date: '14 Mar 2026', content: 'Tips de salud preventiva...', likes: 67, comments: 12, platform: 'Instagram' },
                  { date: '12 Mar 2026', content: 'Promoción especial marzo...', likes: 89, comments: 23, platform: 'Facebook' },
                ].map((post, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{post.content}</p>
                        <p className="text-xs text-gray-500 mt-1">{post.date} • {post.platform}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <span>{post.likes} me gusta</span>
                      <span>{post.comments} comentarios</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="mensajes" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Bandeja Unificada de Mensajes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { from: 'María González', platform: 'Facebook', message: 'Hola, quisiera información sobre...', time: '10:30 AM', unread: true },
                  { from: 'Carlos Pérez', platform: 'Instagram', message: '¿Tienen disponibilidad para...?', time: '9:45 AM', unread: true },
                  { from: 'Ana Martínez', platform: 'Email', message: 'Agradezco la atención recibida...', time: 'Ayer', unread: false },
                ].map((msg, idx) => (
                  <div key={idx} className={`p-4 rounded-lg ${msg.unread ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-sm">{msg.from}</p>
                          <Badge variant="outline" className="text-xs">{msg.platform}</Badge>
                          {msg.unread && <Badge className="bg-blue-600 text-xs">Nuevo</Badge>}
                        </div>
                        <p className="text-sm text-gray-700">{msg.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{msg.time}</p>
                      </div>
                      <Button size="sm" variant={msg.unread ? 'default' : 'outline'}>
                        Responder
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campanas" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Campañas de Marketing</CardTitle>
              <Button>Nueva Campaña</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Promoción Marzo', status: 'active', reach: 1250, conversions: 45, budget: 5000 },
                  { name: 'Campaña Prevención', status: 'active', reach: 890, conversions: 28, budget: 3000 },
                  { name: 'Aniversario Plaza', status: 'scheduled', reach: 0, conversions: 0, budget: 8000 },
                ].map((campaign, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{campaign.name}</h4>
                        <Badge
                          variant="outline"
                          className={campaign.status === 'active' ?
                            'bg-green-50 text-green-700 border-green-200 mt-1' :
                            'bg-blue-50 text-blue-700 border-blue-200 mt-1'}
                        >
                          {campaign.status === 'active' ? 'Activa' : 'Programada'}
                        </Badge>
                      </div>
                      <p className="font-semibold">${campaign.budget}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Alcance</p>
                        <p className="font-semibold">{campaign.reach}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Conversiones</p>
                        <p className="font-semibold">{campaign.conversions}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">ROI</p>
                        <p className="font-semibold text-green-600">
                          {campaign.conversions > 0 ? '+' + ((campaign.conversions / campaign.reach) * 100).toFixed(1) + '%' : 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reglamentos" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Comunicados a Inquilinos</CardTitle>
              <Button>Nuevo Comunicado</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { title: 'Mantenimiento programado 20 Mar', date: '15 Mar 2026', recipients: 'Todos los inquilinos', status: 'sent' },
                  { title: 'Actualización de reglamento interno', date: '10 Mar 2026', recipients: 'Todos los inquilinos', status: 'sent' },
                  { title: 'Recordatorio de pago mensual', date: '1 Mar 2026', recipients: 'Local 105, 203', status: 'sent' },
                ].map((notice, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{notice.title}</p>
                        <p className="text-sm text-gray-600 mt-1">{notice.date}</p>
                        <p className="text-sm text-gray-500 mt-1">Para: {notice.recipients}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Ver</Button>
                        <Button size="sm" variant="outline">Reenviar</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

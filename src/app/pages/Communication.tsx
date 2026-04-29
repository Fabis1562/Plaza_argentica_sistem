import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Textarea } from '../components/ui/textarea';
import { TrendingUp, MessageCircle, Star, Send, Calendar, Facebook, Instagram, Link, Check, Loader2 } from 'lucide-react';
import { MetaService, SocialMetrics } from '../services/metaService';

export default function Communication() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  
  const [isPublishing, setIsPublishing] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [publishSuccess, setPublishSuccess] = useState(false);
  
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Facebook']);
  
  const [metrics, setMetrics] = useState<SocialMetrics>({
    facebookFollowers: 0,
    facebookGrowth: 0,
    instagramFollowers: 0,
    instagramGrowth: 0
  });

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const status = await MetaService.connectAccount();
      setIsConnected(status.isConnected);
      
      // Once connected, fetch live metrics
      const newMetrics = await MetaService.fetchMetrics();
      setMetrics(newMetrics);
    } catch (error) {
      console.error("Error conectando a Meta:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  const togglePlatform = (platform: string) => {
    if (selectedPlatforms.includes(platform)) {
      setSelectedPlatforms(selectedPlatforms.filter(p => p !== platform));
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
    }
  };

  const handlePublish = async () => {
    if (!postContent || selectedPlatforms.length === 0) return;
    
    setIsPublishing(true);
    setPublishSuccess(false);
    try {
      await MetaService.publishPost(postContent, selectedPlatforms);
      setPublishSuccess(true);
      setPostContent('');
      setTimeout(() => setPublishSuccess(false), 3000); // Hide success after 3s
    } catch (error) {
      console.error("Error publicando:", error);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Comunicación y Marketing</h1>
          <p className="text-gray-500 mt-1">Gestión de redes sociales e integraciones Meta</p>
        </div>
        
        {/* Meta Integration Button */}
        <Button 
          onClick={handleConnect} 
          disabled={isConnected || isConnecting}
          className={`${isConnected ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'} transition-all`}
        >
          {isConnecting ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Conectando API...</>
          ) : isConnected ? (
            <><Check className="w-4 h-4 mr-2" /> Vinculado con Meta</>
          ) : (
            <><Link className="w-4 h-4 mr-2" /> Conectar a Meta for Business</>
          )}
        </Button>
      </div>

      {/* Social Media Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className={!isConnected ? 'opacity-70' : ''}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-blue-800 flex items-center gap-1">
                 Facebook
              </span>
              <Badge variant="outline" className={isConnected ? "bg-green-50 text-green-700 border-green-200" : "bg-gray-50 text-gray-600"}>
                {isConnected ? 'Sincronizado' : 'Offline'}
              </Badge>
            </div>
            <p className="text-2xl font-bold">
               {isConnected ? metrics.facebookFollowers.toLocaleString() : '---'}
            </p>
            <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
              <TrendingUp className="w-4 h-4" />
              <span>{isConnected ? `+${metrics.facebookGrowth}%` : '---'} este mes</span>
            </div>
          </CardContent>
        </Card>

        <Card className={!isConnected ? 'opacity-70' : ''}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-pink-700 flex items-center gap-1">
                 Instagram
              </span>
              <Badge variant="outline" className={isConnected ? "bg-green-50 text-green-700 border-green-200" : "bg-gray-50 text-gray-600"}>
                {isConnected ? 'Sincronizado' : 'Offline'}
              </Badge>
            </div>
            <p className="text-2xl font-bold">
              {isConnected ? metrics.instagramFollowers.toLocaleString() : '---'}
            </p>
            <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
              <TrendingUp className="w-4 h-4" />
              <span>{isConnected ? `+${metrics.instagramGrowth}%` : '---'} este mes</span>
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
              <span className="text-sm text-gray-600">Bandeja Meta Base</span>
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
          <TabsTrigger value="publicaciones">Publicaciones API</TabsTrigger>
          <TabsTrigger value="mensajes">Inbox Unificado</TabsTrigger>
          <TabsTrigger value="campanas">Campañas Ads</TabsTrigger>
          <TabsTrigger value="comunidad">Comunidad</TabsTrigger>
          <TabsTrigger value="reglamentos">Reglamentos</TabsTrigger>
        </TabsList>

        <TabsContent value="publicaciones" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Lanzador de Contenido (Meta API)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!isConnected && (
                   <div className="p-3 bg-blue-50 text-blue-800 rounded-md text-sm border border-blue-200">
                     Aviso: Debes conectar la API de Meta para enviar publicaciones reales o simular el entorno.
                   </div>
                )}
                <Textarea 
                  placeholder={isConnected ? "¿Qué novedades hay en Torre Argentica hoy?" : "Conecta con Meta para escribir..."} 
                  rows={5} 
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  disabled={!isConnected || isPublishing}
                />
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled={!isConnected || isPublishing}>Agregar Medio</Button>
                  <Button variant="outline" size="sm" disabled={!isConnected || isPublishing}>
                    <Calendar className="w-4 h-4 mr-2" />
                    Programar
                  </Button>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Destinos API:</span>
                  <Badge 
                     variant={selectedPlatforms.includes('Facebook') ? "default" : "outline"}
                     className={`cursor-pointer ${selectedPlatforms.includes('Facebook') ? 'bg-blue-600' : ''}`}
                     onClick={() => isConnected && togglePlatform('Facebook')}
                  >
                     Facebook Page
                  </Badge>
                  <Badge 
                     variant={selectedPlatforms.includes('Instagram') ? "default" : "outline"}
                     className={`cursor-pointer ${selectedPlatforms.includes('Instagram') ? 'bg-pink-600' : ''}`}
                     onClick={() => isConnected && togglePlatform('Instagram')}
                  >
                     Instagram Business
                  </Badge>
                </div>

                <Button 
                   className="w-full relative" 
                   disabled={!isConnected || isPublishing || !postContent || selectedPlatforms.length === 0}
                   onClick={handlePublish}
                >
                  {isPublishing ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Subiendo a Meta... </>
                  ) : publishSuccess ? (
                    <><Check className="w-4 h-4 mr-2" /> ¡Publicado con éxito!</>
                  ) : (
                    <><Send className="w-4 h-4 mr-2" /> Habilitar Publicación (POST /feed)</>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Historial de Posts (Graph API)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: '16 Mar 2026', content: 'Nuevos horarios de atención...', likes: 45, comments: 8, platform: 'Facebook' },
                  { date: '14 Mar 2026', content: 'Tips preventivos...', likes: 67, comments: 12, platform: 'Instagram' },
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
                      <span>{post.comments} interacciones</span>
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
              <CardTitle>Bandeja Unificada (Webhooks Meta)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { from: 'María González', platform: 'Messenger', message: 'Hola, quisiera información sobre locales...', time: '10:30 AM', unread: true },
                  { from: 'Carlos Pérez', platform: 'IG Direct', message: '¿Tienen disponibilidad en Torre A...?', time: '9:45 AM', unread: true },
                  { from: 'Ana Martínez', platform: 'WhatsApp API', message: 'Gracias por la consulta...', time: 'Ayer', unread: false },
                ].map((msg, idx) => (
                  <div key={idx} className={`p-4 rounded-lg ${msg.unread ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-sm">{msg.from}</p>
                          <Badge variant="outline" className="text-xs">{msg.platform}</Badge>
                          {msg.unread && <Badge className="bg-blue-600 text-xs">Nuevo Webhook</Badge>}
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
              <p className="text-sm text-gray-500 py-4 text-center">Datos sincronizados con Meta Ads Manager</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comunidad" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Comunidad</CardTitle>
            </CardHeader>
            <CardContent><p className="text-sm text-gray-500 text-center py-4">Foros y debates desactivados</p></CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reglamentos" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Reglamentos Inquilinos</CardTitle>
            </CardHeader>
            <CardContent><p className="text-sm text-gray-500 text-center py-4">Vista de comunicados internos (Email)</p></CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../components/ui/carousel";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { motion } from "framer-motion";
import { MapPin, Phone, ShieldCheck, Stethoscope, Users, Clock, CalendarDays, Maximize, Video } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [showLocales, setShowLocales] = useState(false);
  
  const doctors = [
    { name: "Dr. Juan Pérez", specialty: "Odontología", schedule: "Lun - Vie | 09:00 - 18:00", id: 1 },
    { name: "Dra. Ana García", specialty: "Pediatría", schedule: "Lun - Sáb | 10:00 - 14:00", id: 2 },
    { name: "Dr. Roberto Gómez", specialty: "Cardiología", schedule: "Mar - Jue | 14:00 - 19:00", id: 3 },
  ];

  const features = [
    { icon: <ShieldCheck className="h-6 w-6 text-blue-500" />, title: "Atención de Calidad", desc: "Los mejores estándares médicos a tu disposición." },
    { icon: <Users className="h-6 w-6 text-blue-500" />, title: "Staff Altamente Capacitado", desc: "Especialistas certificados con amplia experiencia." },
    { icon: <Clock className="h-6 w-6 text-blue-500" />, title: "Horarios Flexibles", desc: "Trabajamos todos los días para cuidar tu ." },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* 0. Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Torre <span className="text-blue-600">Argentica</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex text-slate-600 hover:text-blue-600 hover:bg-blue-50" onClick={() => document.getElementById('directorio')?.scrollIntoView({ behavior: 'smooth' })}>
              Directorio
            </Button>
            <Button variant="default" className="rounded-full px-6 bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20" onClick={() => navigate('/login')}>
              Iniciar Sesión
            </Button>
          </div>
        </div>
      </header>

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-white pt-32 pb-24 border-b">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto space-y-4"
          >
            <Badge variant="secondary" className="px-4 py-1 text-sm rounded-full text-blue-600 bg-blue-50 border-blue-200">
              Bienvenido a tu centro médico
            </Badge>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
              Torre <span className="text-blue-600">Argentica</span>
            </h1>
            <p className="text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
              Tu  y la de tu familia en el mejor lugar. Contamos con tecnología de punta y especialistas de primer nivel.
            </p>
            <div className="flex justify-center gap-4 pt-4 flex-wrap">
              <Button size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-all" onClick={() => navigate('/login')}>
                Ingresar a mi Cuenta
              </Button>
              <Button size="lg" variant="outline" className="rounded-full bg-white text-blue-600 border-blue-200 hover:bg-blue-50 hover:border-blue-300" onClick={() => document.getElementById('oportunidad-locales')?.scrollIntoView({ behavior: 'smooth' })}>
                Ver Locales Disponibles
              </Button>
            </div>
          </motion.div>

          <motion.div
            id="oportunidad-locales"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-5xl mx-auto mt-12"
          >
            <Carousel className="w-full shadow-2xl rounded-2xl overflow-hidden border bg-white">
              <CarouselContent>
                <CarouselItem>
                  <div className="relative aspect-[21/9] bg-gradient-to-br from-slate-800 to-slate-900 flex flex-col items-center justify-center text-white p-8 overflow-hidden group">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                    <div className="relative z-20 text-center space-y-4">
                      <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-md">Instalaciones</Badge>
                      <h3 className="text-3xl md:text-4xl font-bold">Instalaciones Modernas</h3>
                      <p className="text-slate-200 text-lg max-w-lg mx-auto">Conoce nuestra fachada y nuestros espacios diseñados para tu comodidad.</p>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className="relative aspect-[21/9] bg-gradient-to-r from-blue-600 to-cyan-500 flex flex-col items-center justify-center text-white p-8">
                    <div className="relative z-20 text-center space-y-4">
                      <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-500 border-0">¡Oportunidad!</Badge>
                      <h3 className="text-3xl md:text-4xl font-bold">Locales Disponibles</h3>
                      <p className="text-blue-50 text-lg max-w-lg mx-auto">Únete a nuestro directorio médico. Consultorio 102 disponible para alquiler.</p>
                      <Button variant="secondary" className="mt-4 rounded-full font-semibold text-blue-700 hover:bg-white" onClick={() => setShowLocales(true)}>Más Información</Button>
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="left-4 bg-white/50 backdrop-blur border-0 hover:bg-white" />
              <CarouselNext className="right-4 bg-white/50 backdrop-blur border-0 hover:bg-white" />
            </Carousel>
          </motion.div>
        </div>
      </section>

      {/* 2. Features / Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 space-y-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/50 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-sm ring-1 ring-slate-200/50">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Directorio Médico */}
      <section id="directorio" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900">Directorio Médico</h2>
            <p className="text-slate-600 text-lg">Encuentra al especialista ideal para ti y agenda tu consulta de manera rápida y sencilla.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doc, idx) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <Card className="h-full hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden group flex flex-col">
                  <div className="h-2 w-full bg-slate-100 group-hover:bg-blue-500 transition-colors shrink-0" />
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <CardTitle className="text-xl font-bold text-slate-900">{doc.name}</CardTitle>
                        <CardDescription className="flex items-center gap-1.5 mt-2">
                          <Stethoscope className="w-4 h-4 text-blue-500" />
                          <span className="font-medium text-slate-700">{doc.specialty}</span>
                        </CardDescription>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <span className="text-lg font-bold">{doc.name.replace('Dr. ', '').replace('Dra. ', '').charAt(0)}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6 grow">
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-sm">
                      <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-slate-900">Horario de Atención</p>
                        <p className="text-slate-600 mt-0.5">{doc.schedule}</p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 border-t p-4 bg-slate-50/50 mt-auto">
                    <Button variant="ghost" className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-semibold group-hover:bg-blue-600 group-hover:text-white transition-all" onClick={() => navigate('/login')}>
                      <CalendarDays className="w-4 h-4 mr-2" /> Agendar Turno
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl font-bold">¿Necesitas más información?</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Contáctanos para resolver tus dudas o ayudarte a encontrar el local ideal para tu consultorio.
          </p>
          <div className="flex justify-center flex-wrap gap-4 pt-4">
            <Button size="lg" variant="secondary" className="rounded-full shadow-lg gap-2 text-blue-700" onClick={() => window.location.href = 'tel:+1234567890'}>
              <Phone className="w-5 h-5" /> Llamar Ahora
            </Button>
            <Button size="lg" variant="outline" className="rounded-full bg-transparent border-blue-400 text-white hover:bg-blue-700 hover:text-white border-2 gap-2" onClick={() => window.open('https://maps.google.com', '_blank')}>
              <MapPin className="w-5 h-5" /> Ver Ubicación
            </Button>
          </div>
        </div>
      </section>

      {/* Locales Modal */}
      <Dialog open={showLocales} onOpenChange={setShowLocales}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" /> Locales Clínicos Disponibles
            </DialogTitle>
            <DialogDescription>
              Conoce nuestros espacios diseñados específicamente para profesionales de la salud, equipados con la mejor infraestructura.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {/* Local 1 */}
            <Card className="overflow-hidden border-blue-100 hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-slate-900 relative group flex items-center justify-center">
                <Video className="w-12 h-12 text-white/50 group-hover:text-white/80 transition-colors" />
                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                  Tour Virtual.mp4
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-lg text-slate-900">Consultorio 102</h4>
                    <p className="text-blue-600 font-medium text-sm">Torre A - Nivel 1</p>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Disponible</Badge>
                </div>
                <div className="flex gap-4 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                  <div className="flex items-center gap-1.5"><Maximize className="w-4 h-4"/> 25 m²</div>
                  <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4"/> Vista Exterior</div>
                </div>
                <ul className="text-sm space-y-1 text-slate-600">
                  <li>• Medio baño privado instalado</li>
                  <li>• Climatización independiente</li>
                  <li>• Conexión a red de oxígeno</li>
                </ul>
                <div className="pt-2 border-t mt-3">
                  <p className="text-xs text-slate-500">Renta Mensual</p>
                  <p className="text-xl font-bold text-slate-900">$12,500 <span className="text-sm font-normal text-slate-500">MXN</span></p>
                </div>
                <Button className="w-full mt-2 bg-green-600 hover:bg-green-700 text-white" onClick={() => { window.open('https://wa.me/5211234567890?text=Hola,%20me%20interesa%20recibir%20asesor%C3%ADa%20sobre%20el%20Consultorio%20102%20en%20Torre%20Argentica.', '_blank'); }}>Solicitar Asesoría por WhatsApp</Button>
              </CardContent>
            </Card>

            {/* Local 2 */}
            <Card className="overflow-hidden border-blue-100 hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-slate-800 relative group flex items-center justify-center">
                <Video className="w-12 h-12 text-white/50 group-hover:text-white/80 transition-colors" />
                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                  Tour Virtual.mp4
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-lg text-slate-900">Consultorio 305</h4>
                    <p className="text-blue-600 font-medium text-sm">Torre B - Nivel 3</p>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Disponible</Badge>
                </div>
                <div className="flex gap-4 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                  <div className="flex items-center gap-1.5"><Maximize className="w-4 h-4"/> 35 m²</div>
                  <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4"/> Vista Interior</div>
                </div>
                <ul className="text-sm space-y-1 text-slate-600">
                  <li>• Espacio para área de exploración y entrevista</li>
                  <li>• Sala de espera compartida contigua</li>
                  <li>• Extractor de aire y filtros HEPA</li>
                </ul>
                <div className="pt-2 border-t mt-3">
                  <p className="text-xs text-slate-500">Renta Mensual</p>
                  <p className="text-xl font-bold text-slate-900">$15,800 <span className="text-sm font-normal text-slate-500">MXN</span></p>
                </div>
                <Button className="w-full mt-2 bg-green-600 hover:bg-green-700 text-white" onClick={() => { window.open('https://wa.me/5211234567890?text=Hola,%20me%20interesa%20recibir%20asesor%C3%ADa%20sobre%20el%20Consultorio%20305%20en%20Torre%20Argentica.', '_blank'); }}>Solicitar Asesoría por WhatsApp</Button>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
<?php
// views/home.php
session_start();
?>
<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Torre Argentica - Tu Centro Médico</title>
    <link rel="stylesheet" href="../public/css/styles.css">
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        .modal { display: none; }
        .modal.active { display: flex; }
        
        /* Simple scroll snap for carousel */
        .carousel-container {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        .carousel-container::-webkit-scrollbar {
            display: none;
        }
        .carousel-item {
            scroll-snap-align: start;
            flex: 0 0 100%;
        }
    </style>
</head>
<body class="min-h-screen bg-slate-50/50 antialiased">
    <!-- 0. Navbar -->
    <header class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div class="flex items-center gap-2 cursor-pointer" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })">
                <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                    <span class="text-white font-bold text-xl">T</span>
                </div>
                <span class="text-xl font-bold text-slate-900 tracking-tight">
                    Torre <span class="text-blue-600">Argentica</span>
                </span>
            </div>
            <div class="flex items-center gap-4">
                <button class="hidden sm:inline-flex text-slate-600 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-md transition-colors" onclick="document.getElementById('directorio').scrollIntoView({ behavior: 'smooth' })">
                    Directorio
                </button>
                <a href="login.php" class="inline-flex items-center justify-center rounded-full px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all font-medium">
                    Iniciar Sesión
                </a>
            </div>
        </div>
    </header>

    <!-- 1. Hero Section -->
    <section class="relative overflow-hidden bg-white pt-32 pb-24 border-b">
        <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div class="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <div class="max-w-3xl mx-auto space-y-4 animate-fade-in-up">
                <span class="inline-flex items-center rounded-full px-4 py-1 text-sm font-semibold text-blue-600 bg-blue-50 border border-blue-200">
                    Bienvenido a tu centro médico
                </span>
                <h1 class="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
                    Torre <span class="text-blue-600">Argentica</span>
                </h1>
                <p class="text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
                    Tu salud y la de tu familia en el mejor lugar. Contamos con tecnología de punta y especialistas de primer nivel.
                </p>
                <div class="flex justify-center gap-4 pt-4 flex-wrap">
                    <a href="login.php" class="inline-flex items-center justify-center h-11 rounded-full px-8 bg-slate-900 text-white shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all font-medium">
                        Ingresar a mi Cuenta
                    </a>
                    <button class="inline-flex items-center justify-center h-11 rounded-full px-8 bg-white text-blue-600 border border-blue-200 hover:bg-blue-50 hover:border-blue-300 font-medium transition-colors" onclick="document.getElementById('oportunidad-locales').scrollIntoView({ behavior: 'smooth' })">
                        Ver Locales Disponibles
                    </button>
                </div>
            </div>

            <!-- Carousel -->
            <div id="oportunidad-locales" class="max-w-5xl mx-auto mt-12 relative group">
                <div class="w-full shadow-2xl rounded-2xl overflow-hidden border bg-white relative">
                    <div id="hero-carousel" class="carousel-container w-full">
                        
                        <!-- Slide 1 -->
                        <div class="carousel-item relative aspect-[21/9] bg-gradient-to-br from-slate-800 to-slate-900 flex flex-col items-center justify-center text-white p-8 overflow-hidden group/slide">
                            <div class="absolute inset-0 bg-black/20 group-hover/slide:bg-black/10 transition-colors z-10"></div>
                            <div class="relative z-20 text-center space-y-4">
                                <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-white/20 hover:bg-white/30 text-white backdrop-blur-md">Instalaciones</span>
                                <h3 class="text-3xl md:text-4xl font-bold">Instalaciones Modernas</h3>
                                <p class="text-slate-200 text-lg max-w-lg mx-auto">Conoce nuestra fachada y nuestros espacios diseñados para tu comodidad.</p>
                            </div>
                        </div>

                        <!-- Slide 2 -->
                        <div class="carousel-item relative aspect-[21/9] bg-gradient-to-r from-blue-600 to-cyan-500 flex flex-col items-center justify-center text-white p-8">
                            <div class="relative z-20 text-center space-y-4">
                                <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-yellow-400 text-yellow-900 hover:bg-yellow-500">¡Oportunidad!</span>
                                <h3 class="text-3xl md:text-4xl font-bold">Locales Disponibles</h3>
                                <p class="text-blue-50 text-lg max-w-lg mx-auto">Únete a nuestro directorio médico. Consultorio 102 disponible para alquiler.</p>
                                <button class="mt-4 h-10 px-4 rounded-full font-semibold bg-slate-100 text-blue-700 hover:bg-white transition-colors" onclick="openModal('locales-modal')">Más Información</button>
                            </div>
                        </div>

                    </div>
                    
                    <!-- Carousel Controls -->
                    <button onclick="scrollCarousel(-1)" class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/50 backdrop-blur border border-slate-200 hover:bg-white flex items-center justify-center z-30 transition-colors opacity-0 group-hover:opacity-100">
                        <i data-lucide="chevron-left" class="w-5 h-5"></i>
                    </button>
                    <button onclick="scrollCarousel(1)" class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/50 backdrop-blur border border-slate-200 hover:bg-white flex items-center justify-center z-30 transition-colors opacity-0 group-hover:opacity-100">
                        <i data-lucide="chevron-right" class="w-5 h-5"></i>
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- 2. Features -->
    <section class="py-16 bg-white">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="flex flex-col items-center text-center p-6 space-y-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/50 transition-colors">
                    <div class="p-3 bg-white rounded-xl shadow-sm ring-1 ring-slate-200/50">
                        <i data-lucide="shield-check" class="w-6 h-6 text-blue-500"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-slate-900">Atención de Calidad</h3>
                    <p class="text-slate-600">Los mejores estándares médicos a tu disposición.</p>
                </div>
                <div class="flex flex-col items-center text-center p-6 space-y-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/50 transition-colors">
                    <div class="p-3 bg-white rounded-xl shadow-sm ring-1 ring-slate-200/50">
                        <i data-lucide="users" class="w-6 h-6 text-blue-500"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-slate-900">Staff Altamente Capacitado</h3>
                    <p class="text-slate-600">Especialistas certificados con amplia experiencia.</p>
                </div>
                <div class="flex flex-col items-center text-center p-6 space-y-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:bg-blue-50/50 transition-colors">
                    <div class="p-3 bg-white rounded-xl shadow-sm ring-1 ring-slate-200/50">
                        <i data-lucide="clock" class="w-6 h-6 text-blue-500"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-slate-900">Horarios Flexibles</h3>
                    <p class="text-slate-600">Trabajamos todos los días para cuidar tu salud.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 3. Directorio Médico -->
    <section id="directorio" class="py-20">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div class="text-center space-y-4 max-w-2xl mx-auto">
                <h2 class="text-3xl font-bold text-slate-900">Directorio Médico</h2>
                <p class="text-slate-600 text-lg">Encuentra al especialista ideal para ti y agenda tu consulta de manera rápida y sencilla.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Doctor 1 -->
                <div class="rounded-xl border bg-card text-card-foreground bg-white h-full hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden group flex flex-col">
                    <div class="h-2 w-full bg-slate-100 group-hover:bg-blue-500 transition-colors shrink-0"></div>
                    <div class="p-6 pb-4">
                        <div class="flex justify-between items-start gap-4">
                            <div>
                                <h3 class="text-xl font-bold text-slate-900">Dr. Juan Pérez</h3>
                                <p class="text-sm text-muted-foreground flex items-center gap-1.5 mt-2">
                                    <i data-lucide="stethoscope" class="w-4 h-4 text-blue-500"></i>
                                    <span class="font-medium text-slate-700">Odontología</span>
                                </p>
                            </div>
                            <div class="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                <span class="text-lg font-bold">J</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-6 pt-0 pb-6 grow">
                        <div class="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-sm">
                            <i data-lucide="clock" class="w-4 h-4 text-slate-500 shrink-0 mt-0.5"></i>
                            <div>
                                <p class="font-medium text-slate-900">Horario de Atención</p>
                                <p class="text-slate-600 mt-0.5">Lun - Vie | 09:00 - 18:00</p>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center p-4 pt-0 border-t bg-slate-50/50 mt-auto">
                        <a href="login.php" class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors h-10 px-4 py-2 w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 group-hover:bg-blue-600 group-hover:text-white">
                            <i data-lucide="calendar-days" class="w-4 h-4 mr-2"></i> Agendar Turno
                        </a>
                    </div>
                </div>

                <!-- Doctor 2 -->
                <div class="rounded-xl border bg-card text-card-foreground bg-white h-full hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden group flex flex-col">
                    <div class="h-2 w-full bg-slate-100 group-hover:bg-blue-500 transition-colors shrink-0"></div>
                    <div class="p-6 pb-4">
                        <div class="flex justify-between items-start gap-4">
                            <div>
                                <h3 class="text-xl font-bold text-slate-900">Dra. Ana García</h3>
                                <p class="text-sm text-muted-foreground flex items-center gap-1.5 mt-2">
                                    <i data-lucide="stethoscope" class="w-4 h-4 text-blue-500"></i>
                                    <span class="font-medium text-slate-700">Pediatría</span>
                                </p>
                            </div>
                            <div class="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                <span class="text-lg font-bold">A</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-6 pt-0 pb-6 grow">
                        <div class="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-sm">
                            <i data-lucide="clock" class="w-4 h-4 text-slate-500 shrink-0 mt-0.5"></i>
                            <div>
                                <p class="font-medium text-slate-900">Horario de Atención</p>
                                <p class="text-slate-600 mt-0.5">Lun - Sáb | 10:00 - 14:00</p>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center p-4 pt-0 border-t bg-slate-50/50 mt-auto">
                        <a href="login.php" class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors h-10 px-4 py-2 w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 group-hover:bg-blue-600 group-hover:text-white">
                            <i data-lucide="calendar-days" class="w-4 h-4 mr-2"></i> Agendar Turno
                        </a>
                    </div>
                </div>

                <!-- Doctor 3 -->
                <div class="rounded-xl border bg-card text-card-foreground bg-white h-full hover:-translate-y-1 hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden group flex flex-col">
                    <div class="h-2 w-full bg-slate-100 group-hover:bg-blue-500 transition-colors shrink-0"></div>
                    <div class="p-6 pb-4">
                        <div class="flex justify-between items-start gap-4">
                            <div>
                                <h3 class="text-xl font-bold text-slate-900">Dr. Roberto Gómez</h3>
                                <p class="text-sm text-muted-foreground flex items-center gap-1.5 mt-2">
                                    <i data-lucide="stethoscope" class="w-4 h-4 text-blue-500"></i>
                                    <span class="font-medium text-slate-700">Cardiología</span>
                                </p>
                            </div>
                            <div class="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                <span class="text-lg font-bold">R</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-6 pt-0 pb-6 grow">
                        <div class="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-sm">
                            <i data-lucide="clock" class="w-4 h-4 text-slate-500 shrink-0 mt-0.5"></i>
                            <div>
                                <p class="font-medium text-slate-900">Horario de Atención</p>
                                <p class="text-slate-600 mt-0.5">Mar - Jue | 14:00 - 19:00</p>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center p-4 pt-0 border-t bg-slate-50/50 mt-auto">
                        <a href="login.php" class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors h-10 px-4 py-2 w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 group-hover:bg-blue-600 group-hover:text-white">
                            <i data-lucide="calendar-days" class="w-4 h-4 mr-2"></i> Agendar Turno
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. CTA -->
    <section class="bg-blue-600 text-white py-16">
        <div class="container mx-auto px-4 text-center space-y-6">
            <h2 class="text-3xl font-bold">¿Necesitas más información?</h2>
            <p class="text-blue-100 text-lg max-w-2xl mx-auto">
                Contáctanos para resolver tus dudas o ayudarte a encontrar el local ideal para tu consultorio.
            </p>
            <div class="flex justify-center flex-wrap gap-4 pt-4">
                <button class="inline-flex items-center justify-center rounded-full h-11 px-8 bg-white/20 hover:bg-white/30 text-white shadow-lg gap-2 font-medium" onclick="window.location.href = 'tel:+1234567890'">
                    <i data-lucide="phone" class="w-5 h-5"></i> Llamar Ahora
                </button>
                <button class="inline-flex items-center justify-center rounded-full h-11 px-8 bg-transparent border-2 border-blue-400 text-white hover:bg-blue-700 hover:border-blue-700 gap-2 font-medium" onclick="window.open('https://maps.google.com', '_blank')">
                    <i data-lucide="map-pin" class="w-5 h-5"></i> Ver Ubicación
                </button>
            </div>
        </div>
    </section>

    <!-- Locales Modal -->
    <div id="locales-modal" class="modal fixed inset-0 z-[100] items-center justify-center">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" onclick="closeModal('locales-modal')"></div>
        <div class="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl">
            <div class="flex justify-between items-center mb-4">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <i data-lucide="map-pin" class="w-5 h-5 text-blue-600"></i> Locales Clínicos Disponibles
                    </h2>
                    <p class="text-sm text-slate-500 mt-1">Conoce nuestros espacios diseñados específicamente para profesionales de la salud.</p>
                </div>
                <button class="p-2 hover:bg-slate-100 rounded-full transition-colors" onclick="closeModal('locales-modal')">
                    <i data-lucide="x" class="w-5 h-5 text-slate-500"></i>
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <!-- Local 1 -->
                <div class="rounded-xl border border-blue-100 bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                    <div class="aspect-video bg-slate-900 relative group flex items-center justify-center">
                        <i data-lucide="video" class="w-12 h-12 text-white/50 group-hover:text-white/80 transition-colors"></i>
                        <div class="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">Tour Virtual.mp4</div>
                    </div>
                    <div class="p-4 space-y-3">
                        <div class="flex justify-between items-start">
                            <div>
                                <h4 class="font-bold text-lg text-slate-900">Consultorio 102</h4>
                                <p class="text-blue-600 font-medium text-sm">Torre A - Nivel 1</p>
                            </div>
                            <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-green-50 text-green-700 border border-green-200">Disponible</span>
                        </div>
                        <div class="flex gap-4 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                            <div class="flex items-center gap-1.5"><i data-lucide="maximize" class="w-4 h-4"></i> 25 m²</div>
                            <div class="flex items-center gap-1.5"><i data-lucide="map-pin" class="w-4 h-4"></i> Vista Exterior</div>
                        </div>
                        <ul class="text-sm space-y-1 text-slate-600">
                            <li>• Medio baño privado instalado</li>
                            <li>• Climatización independiente</li>
                            <li>• Conexión a red de oxígeno</li>
                        </ul>
                        <div class="pt-2 border-t mt-3">
                            <p class="text-xs text-slate-500">Renta Mensual</p>
                            <p class="text-xl font-bold text-slate-900">$12,500 <span class="text-sm font-normal text-slate-500">MXN</span></p>
                        </div>
                        <button class="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 w-full mt-2 bg-green-600 hover:bg-green-700 text-white transition-colors" onclick="window.open('https://wa.me/5211234567890?text=Hola,%20me%20interesa%20recibir%20asesor%C3%ADa%20sobre%20el%20Consultorio%20102%20en%20Torre%20Argentica.', '_blank')">
                            Solicitar Asesoría por WhatsApp
                        </button>
                    </div>
                </div>

                <!-- Local 2 -->
                <div class="rounded-xl border border-blue-100 bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                    <div class="aspect-video bg-slate-800 relative group flex items-center justify-center">
                        <i data-lucide="video" class="w-12 h-12 text-white/50 group-hover:text-white/80 transition-colors"></i>
                        <div class="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">Tour Virtual.mp4</div>
                    </div>
                    <div class="p-4 space-y-3">
                        <div class="flex justify-between items-start">
                            <div>
                                <h4 class="font-bold text-lg text-slate-900">Consultorio 305</h4>
                                <p class="text-blue-600 font-medium text-sm">Torre B - Nivel 3</p>
                            </div>
                            <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-green-50 text-green-700 border border-green-200">Disponible</span>
                        </div>
                        <div class="flex gap-4 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                            <div class="flex items-center gap-1.5"><i data-lucide="maximize" class="w-4 h-4"></i> 35 m²</div>
                            <div class="flex items-center gap-1.5"><i data-lucide="map-pin" class="w-4 h-4"></i> Vista Interior</div>
                        </div>
                        <ul class="text-sm space-y-1 text-slate-600">
                            <li>• Espacio para área de exploración y entrevista</li>
                            <li>• Sala de espera compartida contigua</li>
                            <li>• Extractor de aire y filtros HEPA</li>
                        </ul>
                        <div class="pt-2 border-t mt-3">
                            <p class="text-xs text-slate-500">Renta Mensual</p>
                            <p class="text-xl font-bold text-slate-900">$15,800 <span class="text-sm font-normal text-slate-500">MXN</span></p>
                        </div>
                        <button class="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 w-full mt-2 bg-green-600 hover:bg-green-700 text-white transition-colors" onclick="window.open('https://wa.me/5211234567890?text=Hola,%20me%20interesa%20recibir%20asesor%C3%ADa%20sobre%20el%20Consultorio%20305%20en%20Torre%20Argentica.', '_blank')">
                            Solicitar Asesoría por WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        lucide.createIcons();

        // Modals Logic
        function openModal(id) {
            document.getElementById(id).classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
        function closeModal(id) {
            document.getElementById(id).classList.remove('active');
            document.body.style.overflow = '';
        }

        // Carousel Logic
        let currentSlide = 0;
        function scrollCarousel(dir) {
            const container = document.getElementById('hero-carousel');
            const items = container.querySelectorAll('.carousel-item');
            currentSlide += dir;
            if (currentSlide < 0) currentSlide = items.length - 1;
            if (currentSlide >= items.length) currentSlide = 0;
            container.scrollTo({
                left: currentSlide * container.offsetWidth,
                behavior: 'smooth'
            });
        }
    </script>
</body>
</html>

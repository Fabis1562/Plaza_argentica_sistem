<?php
// views/help.php
include 'layout/header.php';

$role = isset($_SESSION['user_role']) ? $_SESSION['user_role'] : null;

$roleBasedHelp = [
    'paciente' => [
        ['title' => 'Cómo agendar una cita', 'category' => 'Citas', 'icon' => 'book'],
        ['title' => 'Ver mi historial médico', 'category' => 'Expediente', 'icon' => 'file-text'],
        ['title' => 'Descargar recetas', 'category' => 'Recetas', 'icon' => 'file-text'],
    ],
    'medico' => [
        ['title' => 'Crear una consulta', 'category' => 'Consultas', 'icon' => 'book'],
        ['title' => 'Prescribir medicamentos', 'category' => 'Recetas', 'icon' => 'file-text'],
        ['title' => 'Gestionar agenda', 'category' => 'Citas', 'icon' => 'calendar'],
    ],
    'recepcionista' => [
        ['title' => 'Registrar llegada de paciente', 'category' => 'Citas', 'icon' => 'book'],
        ['title' => 'Procesar pagos', 'category' => 'Finanzas', 'icon' => 'dollar-sign'],
        ['title' => 'Confirmar citas', 'category' => 'Citas', 'icon' => 'calendar'],
    ],
    'admin' => [
        ['title' => 'Configurar usuarios', 'category' => 'Administración', 'icon' => 'users'],
        ['title' => 'Ver reportes financieros', 'category' => 'Reportes', 'icon' => 'bar-chart-2'],
        ['title' => 'Gestionar inquilinos', 'category' => 'Inquilinos', 'icon' => 'building-2'],
    ],
];

$contextSuggestions = $role && isset($roleBasedHelp[$role]) ? $roleBasedHelp[$role] : [];
?>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <div>
        <h1 class="text-3xl font-bold text-gray-900">Centro de Ayuda y Soporte</h1>
        <p class="text-gray-500 mt-1">Encuentra ayuda sobre cualquier funcionalidad</p>
    </div>

    <!-- Prominent Search Bar -->
    <div class="rounded-xl border bg-card shadow bg-white p-6">
        <div class="relative">
            <i data-lucide="search" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"></i>
            <input type="text" placeholder="¿Qué necesitas ayuda para hacer hoy?" class="flex w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-12 h-14 text-lg">
        </div>
        <p class="text-sm text-gray-500 mt-2">Busca tutoriales, guías rápidas o contacta con soporte</p>
    </div>

    <!-- Context-based Suggestions -->
    <div class="rounded-xl border bg-card shadow bg-white">
        <div class="p-6 border-b">
            <h3 class="font-semibold text-lg">
                Sugerencias para <?php echo $role === 'paciente' ? 'Pacientes' : ($role === 'medico' ? 'Médicos' : ($role === 'recepcionista' ? 'Recepcionistas' : 'Administradores')); ?>
            </h3>
        </div>
        <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <?php foreach($contextSuggestions as $sug): ?>
                <button class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left flex items-start gap-3 w-full">
                    <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <i data-lucide="<?php echo $sug['icon']; ?>" class="w-5 h-5 text-blue-600"></i>
                    </div>
                    <div class="flex-1">
                        <p class="font-medium text-sm"><?php echo $sug['title']; ?></p>
                        <span class="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold mt-1 bg-gray-50 text-gray-600 border-gray-200">
                            <?php echo $sug['category']; ?>
                        </span>
                    </div>
                </button>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <!-- Help Categories -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <?php if(!$role || $role === 'paciente'): ?>
        <div class="rounded-xl border bg-card shadow bg-white hover:shadow-lg transition-shadow cursor-pointer">
            <div class="p-6 border-b flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <i data-lucide="users" class="w-6 h-6 text-blue-600"></i>
                </div>
                <div>
                    <h3 class="font-semibold text-lg">Para Pacientes</h3>
                    <p class="text-sm text-gray-500">Guías de uso básico</p>
                </div>
            </div>
            <div class="p-6">
                <div class="space-y-2 mb-4">
                    <p class="text-sm text-gray-700">• Cómo agendar citas</p>
                    <p class="text-sm text-gray-700">• Ver mi historial médico</p>
                    <p class="text-sm text-gray-700">• Gestionar pagos</p>
                    <p class="text-sm text-gray-700">• Descargar recetas</p>
                </div>
                <button class="w-full inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">Ver todas las guías</button>
            </div>
        </div>
        <?php endif; ?>

        <?php if(!$role || $role === 'medico'): ?>
        <div class="rounded-xl border bg-card shadow bg-white hover:shadow-lg transition-shadow cursor-pointer">
            <div class="p-6 border-b flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <i data-lucide="activity" class="w-6 h-6 text-green-600"></i>
                </div>
                <div>
                    <h3 class="font-semibold text-lg">Para Médicos</h3>
                    <p class="text-sm text-gray-500">Documentación clínica</p>
                </div>
            </div>
            <div class="p-6">
                <div class="space-y-2 mb-4">
                    <p class="text-sm text-gray-700">• Realizar consultas</p>
                    <p class="text-sm text-gray-700">• Prescribir medicamentos</p>
                    <p class="text-sm text-gray-700">• Gestionar expedientes</p>
                    <p class="text-sm text-gray-700">• Solicitar estudios</p>
                </div>
                <button class="w-full inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">Ver todas las guías</button>
            </div>
        </div>
        <?php endif; ?>

        <?php if(!$role || $role === 'admin' || $role === 'recepcionista'): ?>
        <div class="rounded-xl border bg-card shadow bg-white hover:shadow-lg transition-shadow cursor-pointer">
            <div class="p-6 border-b flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                    <i data-lucide="file-text" class="w-6 h-6 text-purple-600"></i>
                </div>
                <div>
                    <h3 class="font-semibold text-lg">Para Administrativos</h3>
                    <p class="text-sm text-gray-500">Gestión y reportes</p>
                </div>
            </div>
            <div class="p-6">
                <div class="space-y-2 mb-4">
                    <p class="text-sm text-gray-700">• Configurar el sistema</p>
                    <p class="text-sm text-gray-700">• Generar reportes</p>
                    <p class="text-sm text-gray-700">• Gestionar usuarios</p>
                    <p class="text-sm text-gray-700">• Administrar inquilinos</p>
                </div>
                <button class="w-full inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">Ver todas las guías</button>
            </div>
        </div>
        <?php endif; ?>
    </div>

    <!-- Tutorials and FAQs -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-6 border-b">
                <h3 class="font-semibold text-lg flex items-center gap-2"><i data-lucide="video" class="w-5 h-5"></i> Videos Tutoriales</h3>
            </div>
            <div class="p-6">
                <div class="space-y-3">
                    <?php
                    $videos = [
                        ['title' => 'Introducción a Torre Argentica ', 'duration' => '5:30', 'role' => 'all'],
                        ['title' => 'Cómo agendar tu cita', 'duration' => '8:15', 'role' => 'paciente'],
                        ['title' => 'Uso del calendario de citas', 'duration' => '8:15', 'role' => 'medico'],
                        ['title' => 'Generación de reportes financieros', 'duration' => '6:45', 'role' => 'admin'],
                        ['title' => 'Gestión de pacientes', 'duration' => '10:20', 'role' => 'recepcionista'],
                        ['title' => 'Gestión de expedientes médicos', 'duration' => '10:20', 'role' => 'medico'],
                    ];
                    foreach($videos as $v):
                        if($v['role'] === 'all' || !$role || $v['role'] === $role):
                    ?>
                    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer border border-gray-100">
                        <div class="w-16 h-12 bg-gray-200 rounded flex items-center justify-center shrink-0">
                            <i data-lucide="video" class="w-6 h-6 text-gray-600"></i>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-sm"><?php echo $v['title']; ?></p>
                            <p class="text-xs text-gray-500"><?php echo $v['duration']; ?></p>
                        </div>
                    </div>
                    <?php 
                        endif;
                    endforeach; 
                    ?>
                </div>
            </div>
        </div>

        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-6 border-b">
                <h3 class="font-semibold text-lg flex items-center gap-2"><i data-lucide="help-circle" class="w-5 h-5"></i> Preguntas Frecuentes</h3>
            </div>
            <div class="p-6">
                <div class="space-y-3">
                    <?php
                    $faqs = [
                        ['q' => '¿Cómo recupero mi contraseña?', 'role' => 'all'],
                        ['q' => '¿Puedo cancelar una cita?', 'role' => 'paciente'],
                        ['q' => '¿Cómo descargo mis recetas?', 'role' => 'paciente'],
                        ['q' => '¿Dónde veo el historial de pagos?', 'role' => 'admin'],
                        ['q' => '¿Cómo agrego un nuevo paciente al sistema?', 'role' => 'recepcionista'],
                        ['q' => '¿Cómo prescribo un nuevo medicamento?', 'role' => 'medico'],
                    ];
                    foreach($faqs as $f):
                        if($f['role'] === 'all' || !$role || $f['role'] === $role):
                    ?>
                    <button class="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-100">
                        <p class="text-sm font-medium text-gray-900"><?php echo $f['q']; ?></p>
                    </button>
                    <?php 
                        endif;
                    endforeach; 
                    ?>
                </div>
            </div>
        </div>
    </div>

    <!-- Keyboard Shortcuts -->
    <div class="rounded-xl border bg-card shadow bg-white">
        <div class="p-6 border-b">
            <h3 class="font-semibold text-lg flex items-center gap-2"><i data-lucide="keyboard" class="w-5 h-5"></i> Atajos de Teclado</h3>
        </div>
        <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <?php
                $shortcuts = [
                    ['keys' => 'Ctrl + K', 'action' => 'Búsqueda rápida'],
                    ['keys' => 'Ctrl + N', 'action' => 'Nueva cita'],
                    ['keys' => 'Ctrl + P', 'action' => 'Imprimir'],
                    ['keys' => 'Ctrl + S', 'action' => 'Guardar'],
                    ['keys' => 'Esc', 'action' => 'Cerrar modal'],
                    ['keys' => 'Ctrl + /', 'action' => 'Ver atajos'],
                ];
                foreach($shortcuts as $s):
                ?>
                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <span class="text-sm text-gray-700"><?php echo $s['action']; ?></span>
                    <span class="inline-flex items-center rounded border px-2 py-0.5 font-mono text-xs font-semibold bg-white text-gray-700"><?php echo $s['keys']; ?></span>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <!-- Live Support -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="rounded-xl border shadow bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 p-6">
            <h3 class="font-semibold text-lg flex items-center gap-2 text-blue-900 mb-4"><i data-lucide="message-circle" class="w-5 h-5"></i> Chat con Soporte Técnico</h3>
            <p class="text-sm text-blue-800 mb-4">Nuestro equipo está disponible de Lunes a Viernes, 9:00 AM - 6:00 PM</p>
            <button class="w-full inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2">Iniciar Chat en Vivo</button>
        </div>

        <div class="rounded-xl border shadow bg-gradient-to-br from-green-50 to-green-100 border-green-200 p-6">
            <h3 class="font-semibold text-lg flex items-center gap-2 text-green-900 mb-4"><i data-lucide="activity" class="w-5 h-5"></i> Estado del Sistema</h3>
            <div class="space-y-2 mb-4">
                <div class="flex items-center justify-between">
                    <span class="text-sm text-green-800">Uptime</span>
                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-green-600 text-white border-transparent">99.9%</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-green-800">Último mantenimiento</span>
                    <span class="text-sm text-green-700">15 Mar 2026</span>
                </div>
            </div>
            <button class="w-full inline-flex items-center justify-center rounded-md text-sm font-medium border border-green-600 text-green-700 hover:bg-green-50 h-10 px-4 py-2 bg-white">Reportar Problema</button>
        </div>
    </div>

    <!-- Documentation -->
    <div class="rounded-xl border bg-card shadow bg-white">
        <div class="p-6 border-b">
            <h3 class="font-semibold text-lg flex items-center gap-2"><i data-lucide="book" class="w-5 h-5"></i> Manuales de Usuario</h3>
        </div>
        <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <?php
                $manuales = [
                    ['title' => 'Manual de Paciente', 'pages' => 25, 'format' => 'PDF', 'role' => 'paciente'],
                    ['title' => 'Manual de Médico', 'pages' => 58, 'format' => 'PDF', 'role' => 'medico'],
                    ['title' => 'Manual de Recepcionista', 'pages' => 42, 'format' => 'PDF', 'role' => 'recepcionista'],
                    ['title' => 'Manual de Administrador', 'pages' => 95, 'format' => 'PDF', 'role' => 'admin'],
                ];
                foreach($manuales as $m):
                    if(!$role || $m['role'] === $role):
                ?>
                <div class="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow bg-gray-50">
                    <div class="flex items-start gap-3">
                        <div class="w-10 h-10 rounded bg-red-100 flex items-center justify-center shrink-0">
                            <i data-lucide="file-text" class="w-5 h-5 text-red-600"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <p class="font-medium text-sm truncate"><?php echo $m['title']; ?></p>
                            <p class="text-xs text-gray-500 mt-1"><?php echo $m['pages']; ?> páginas • <?php echo $m['format']; ?></p>
                            <button class="w-full mt-3 inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-white hover:bg-slate-100 h-8 px-3">Descargar</button>
                        </div>
                    </div>
                </div>
                <?php 
                    endif;
                endforeach; 
                ?>
            </div>
        </div>
    </div>
</div>

<?php include 'layout/footer.php'; ?>

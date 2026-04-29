<?php
include 'layout/header.php';
?>

<style>
    .tab-content { display: none; }
    .tab-content.active { display: block; }
</style>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <div>
        <h1 class="text-3xl font-bold text-gray-900">Administración y Configuración</h1>
        <p class="text-gray-500 mt-1">Configuración central del sistema</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
    <div class="space-y-2">
            <button class="w-full inline-flex items-center justify-start rounded-md text-sm font-medium border border-input bg-slate-100 h-10 px-4">
                <i data-lucide="users" class="w-4 h-4 mr-2 text-slate-700"></i> Usuarios y Roles
            </button>
            <button class="w-full inline-flex items-center justify-start rounded-md text-sm font-medium border border-transparent hover:bg-slate-100 h-10 px-4 text-slate-600">
                <i data-lucide="database" class="w-4 h-4 mr-2"></i> Catálogos
            </button>
            <button class="w-full inline-flex items-center justify-start rounded-md text-sm font-medium border border-transparent hover:bg-slate-100 h-10 px-4 text-slate-600">
                <i data-lucide="plug" class="w-4 h-4 mr-2"></i> Integraciones
            </button>
            <button class="w-full inline-flex items-center justify-start rounded-md text-sm font-medium border border-transparent hover:bg-slate-100 h-10 px-4 text-slate-600">
                <i data-lucide="shield" class="w-4 h-4 mr-2"></i> Seguridad
            </button>
            <button class="w-full inline-flex items-center justify-start rounded-md text-sm font-medium border border-transparent hover:bg-slate-100 h-10 px-4 text-slate-600">
                <i data-lucide="archive" class="w-4 h-4 mr-2"></i> Respaldos
            </button>
            <button class="w-full inline-flex items-center justify-start rounded-md text-sm font-medium border border-transparent hover:bg-slate-100 h-10 px-4 text-slate-600">
                <i data-lucide="file-text" class="w-4 h-4 mr-2"></i> Auditoría
            </button>
            <button class="w-full inline-flex items-center justify-start rounded-md text-sm font-medium border border-transparent hover:bg-slate-100 h-10 px-4 text-slate-600">
                <i data-lucide="palette" class="w-4 h-4 mr-2"></i> Personalización
            </button>
        </div>

        <div class="lg:col-span-3">
            <div class="w-full">
                <div class="flex overflow-x-auto border-b border-gray-200 hide-scrollbar gap-2 mb-6">
                    <button onclick="switchTab('users')" id="btn-users" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-blue-600 text-blue-600">Usuarios</button>
                    <button onclick="switchTab('catalogs')" id="btn-catalogs" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Catálogos</button>
                    <button onclick="switchTab('integrations')" id="btn-integrations" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Integraciones</button>
                    <button onclick="switchTab('security')" id="btn-security" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Seguridad</button>
                </div>

                <div id="tab-users" class="tab-content active space-y-6">
                    <div class="rounded-xl border bg-card shadow bg-white">
                        <div class="p-6 border-b flex items-center justify-between">
                            <h3 class="font-semibold text-lg">Gestión de Usuarios</h3>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 h-9 px-4">Nuevo Usuario</button>
                        </div>
                        <div class="p-6">
                            <div class="space-y-3">
                                <?php
                                $usuarios = [
                                    ['name' => 'Dr. Carlos Martínez', 'role' => 'Médico', 'status' => 'active', 'email' => 'carlos@example.com'],
                                    ['name' => 'Dra. Ana López', 'role' => 'Médico', 'status' => 'active', 'email' => 'ana@example.com'],
                                    ['name' => 'María García', 'role' => 'Recepcionista', 'status' => 'active', 'email' => 'maria@example.com'],
                                    ['name' => 'Admin Sistema', 'role' => 'Administrador', 'status' => 'active', 'email' => 'admin@example.com'],
                                ];
                                foreach($usuarios as $u):
                                ?>
                                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <p class="font-medium"><?php echo $u['name']; ?></p>
                                        <p class="text-sm text-gray-600"><?php echo $u['email']; ?></p>
                                        <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold mt-1 bg-blue-50 text-blue-700 border-blue-200">
                                            <?php echo $u['role']; ?>
                                        </span>
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <div class="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                                            <div class="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                                        </div>
                                        <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-8 px-3">Editar</button>
                                    </div>
                                </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    </div>

                    <div class="rounded-xl border bg-card shadow bg-white">
                        <div class="p-6 border-b"><h3 class="font-semibold text-lg">Permisos por Rol (RBAC)</h3></div>
                        <div class="p-6 space-y-4">
                            <?php
                            $roles = ['Paciente', 'Médico', 'Recepcionista', 'Administrador'];
                            $perms = ['Ver Citas', 'Crear Citas', 'Ver Expedientes Médicos', 'Recetario Electrónico', 'Facturación', 'Gestión de Locales'];
                            foreach($roles as $rol):
                            ?>
                            <div class="p-4 border border-gray-200 rounded-lg bg-gray-50">
                                <p class="font-medium mb-3"><?php echo $rol; ?></p>
                                <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    <?php 
                                    foreach($perms as $p): 
                                        $checked = ($rol === 'Administrador') ||
                                            ($rol === 'Médico' && (str_contains($p, 'Expedientes') || str_contains($p, 'Recetario') || str_contains($p, 'Citas'))) ||
                                            ($rol === 'Recepcionista' && (str_contains($p, 'Citas') || str_contains($p, 'Facturación'))) ||
                                            ($rol === 'Paciente' && $p === 'Ver Citas');
                                    ?>
                                    <div class="flex items-center gap-2 text-sm opacity-<?php echo $checked ? '100' : '50'; ?>">
                                        <div class="w-8 h-4 rounded-full relative <?php echo $checked ? 'bg-blue-600' : 'bg-gray-300'; ?>">
                                            <div class="w-3 h-3 bg-white rounded-full absolute top-0.5 <?php echo $checked ? 'right-0.5' : 'left-0.5'; ?>"></div>
                                        </div>
                                        <span class="text-gray-700"><?php echo $p; ?></span>
                                    </div>
                                    <?php endforeach; ?>
                                </div>
                            </div>
                            <?php endforeach; ?>
                        </div>
                    </div>
                </div>

                <div id="tab-catalogs" class="tab-content">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="rounded-xl border bg-card shadow bg-white">
                            <div class="p-4 border-b"><h3 class="font-semibold text-sm">Especialidades Médicas</h3></div>
                            <div class="p-4 space-y-2">
                                <?php foreach(['Medicina General', 'Cardiología', 'Pediatría', 'Odontología', 'Dermatología'] as $esp): ?>
                                <div class="flex items-center justify-between p-2 bg-gray-50 rounded">
                                    <span class="text-sm"><?php echo $esp; ?></span>
                                    <button class="text-blue-600 hover:underline text-xs font-medium">Editar</button>
                                </div>
                                <?php endforeach; ?>
                                <button class="w-full mt-3 inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">Agregar Especialidad</button>
                            </div>
                        </div>

                        <div class="rounded-xl border bg-card shadow bg-white">
                            <div class="p-4 border-b"><h3 class="font-semibold text-sm">Tipos de Consulta</h3></div>
                            <div class="p-4 space-y-2">
                                <?php foreach(['Primera vez', 'Seguimiento', 'Urgencia', 'Revisión', 'Control'] as $tipo): ?>
                                <div class="flex items-center justify-between p-2 bg-gray-50 rounded">
                                    <span class="text-sm"><?php echo $tipo; ?></span>
                                    <button class="text-blue-600 hover:underline text-xs font-medium">Editar</button>
                                </div>
                                <?php endforeach; ?>
                                <button class="w-full mt-3 inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">Agregar Tipo</button>
                            </div>
                        </div>

                        <div class="rounded-xl border bg-card shadow bg-white">
                            <div class="p-4 border-b"><h3 class="font-semibold text-sm">Servicios</h3></div>
                            <div class="p-4 space-y-2">
                                <?php foreach(['Consulta General - $850', 'Electrocardiograma - $1200', 'Análisis de Sangre - $600'] as $serv): ?>
                                <div class="flex items-center justify-between p-2 bg-gray-50 rounded">
                                    <span class="text-sm"><?php echo $serv; ?></span>
                                    <button class="text-blue-600 hover:underline text-xs font-medium">Editar</button>
                                </div>
                                <?php endforeach; ?>
                                <button class="w-full mt-3 inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">Agregar Servicio</button>
                            </div>
                        </div>

                        <div class="rounded-xl border bg-card shadow bg-white md:col-span-2">
                            <div class="p-4 border-b"><h3 class="font-semibold text-sm">Inmuebles y Locales Clínicos</h3></div>
                            <div class="p-4 space-y-2">
                                <?php
                                $locales = [
                                    ['name' => 'Consultorio 102', 'features' => '25 m² • Torre A', 'price' => '$12,500 MXN', 'status' => 'Disponible'],
                                    ['name' => 'Consultorio 305', 'features' => '35 m² • Torre B', 'price' => '$15,800 MXN', 'status' => 'Disponible'],
                                    ['name' => 'Local PB-01 Farmacia', 'features' => '80 m² • Planta Baja', 'price' => '$45,000 MXN', 'status' => 'Ocupado'],
                                ];
                                foreach($locales as $loc):
                                ?>
                                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div>
                                        <span class="font-semibold text-sm text-slate-800"><?php echo $loc['name']; ?></span>
                                        <p class="text-xs text-slate-500"><?php echo $loc['features']; ?> • Renta: <?php echo $loc['price']; ?></p>
                                    </div>
                                    <div class="flex items-center gap-3">
                                        <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                                            <?php echo $loc['status'] === 'Disponible' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'; ?>">
                                            <?php echo $loc['status']; ?>
                                        </span>
                                        <button class="text-blue-600 hover:underline text-xs font-medium">Editar Tarifas</button>
                                    </div>
                                </div>
                                <?php endforeach; ?>
                                <button class="w-full mt-3 inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">Registrar Nuevo Local</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="tab-integrations" class="tab-content space-y-6">
                    <div class="rounded-xl border bg-card shadow bg-white">
                        <div class="p-6 border-b"><h3 class="font-semibold text-lg">Integraciones y APIs</h3></div>
                        <div class="p-6 space-y-4">
                            <?php
                            $integraciones = [
                                ['name' => 'Pasarela de Pagos', 'service' => 'Stripe', 'status' => 'active', 'lastSync' => '18 Mar 2026 14:30'],
                                ['name' => 'Facturación SAT', 'service' => 'Facturapi', 'status' => 'active', 'lastSync' => '18 Mar 2026 10:15'],
                                ['name' => 'Servicio SMS', 'service' => 'Twilio', 'status' => 'active', 'lastSync' => '18 Mar 2026 09:00'],
                                ['name' => 'Email Marketing', 'service' => 'SendGrid', 'status' => 'inactive', 'lastSync' => 'N/A'],
                            ];
                            foreach($integraciones as $int):
                            ?>
                            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                                <div>
                                    <p class="font-medium"><?php echo $int['name']; ?></p>
                                    <p class="text-sm text-gray-600"><?php echo $int['service']; ?></p>
                                    <p class="text-xs text-gray-500 mt-1">Última sincronización: <?php echo $int['lastSync']; ?></p>
                                </div>
                                <div class="flex items-center gap-3">
                                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                                        <?php echo $int['status'] === 'active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-700 border-gray-200'; ?>">
                                        <?php echo $int['status'] === 'active' ? 'Activo' : 'Inactivo'; ?>
                                    </span>
                                    <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-white hover:bg-slate-100 h-8 px-3">Configurar</button>
                                </div>
                            </div>
                            <?php endforeach; ?>
                        </div>
                    </div>

                    <div class="rounded-xl border bg-card shadow bg-white">
                        <div class="p-6 border-b"><h3 class="font-semibold text-lg">Logs de Sincronización</h3></div>
                        <div class="p-6">
                            <div class="space-y-2 max-h-64 overflow-y-auto pr-2">
                                <?php
                                $logs = [
                                    ['time' => '14:30', 'service' => 'Stripe', 'action' => 'Pago procesado', 'status' => 'success'],
                                    ['time' => '10:15', 'service' => 'Facturapi', 'action' => 'Factura generada', 'status' => 'success'],
                                    ['time' => '09:00', 'service' => 'Twilio', 'action' => 'SMS enviado', 'status' => 'success'],
                                    ['time' => '08:30', 'service' => 'SendGrid', 'action' => 'Email fallido', 'status' => 'error'],
                                ];
                                foreach($logs as $log):
                                ?>
                                <div class="flex items-center justify-between p-2 text-sm border-b border-gray-100 last:border-0">
                                    <div class="flex items-center gap-3">
                                        <span class="text-gray-500 text-xs w-10"><?php echo $log['time']; ?></span>
                                        <span class="font-medium text-gray-800 w-20"><?php echo $log['service']; ?></span>
                                        <span class="text-gray-600"><?php echo $log['action']; ?></span>
                                    </div>
                                    <span class="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase 
                                        <?php echo $log['status'] === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'; ?>">
                                        <?php echo $log['status'] === 'success' ? 'Éxito' : 'Error'; ?>
                                    </span>
                                </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="tab-security" class="tab-content space-y-6">
                    <div class="rounded-xl border bg-card shadow bg-white">
                        <div class="p-6 border-b"><h3 class="font-semibold text-lg">Políticas de Seguridad</h3></div>
                        <div class="p-6 space-y-4">
                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p class="font-medium text-sm">Autenticación de Dos Factores (2FA)</p>
                                    <p class="text-xs text-gray-600">Requerida para médicos y administradores</p>
                                </div>
                                <div class="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer"><div class="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></div></div>
                            </div>
                            
                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p class="font-medium text-sm">Longitud mínima de contraseña</p>
                                    <p class="text-xs text-gray-600">Mínimo 8 caracteres</p>
                                </div>
                                <input type="number" value="8" class="w-16 px-2 py-1 border border-gray-300 rounded text-center bg-white" readonly />
                            </div>

                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p class="font-medium text-sm">Expiración de sesión (minutos)</p>
                                    <p class="text-xs text-gray-600">Tiempo de inactividad antes de cerrar sesión</p>
                                </div>
                                <input type="number" value="30" class="w-16 px-2 py-1 border border-gray-300 rounded text-center bg-white" readonly />
                            </div>

                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p class="font-medium text-sm">Bloqueo por intentos fallidos</p>
                                    <p class="text-xs text-gray-600">Bloquear cuenta después de 5 intentos</p>
                                </div>
                                <div class="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer"><div class="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></div></div>
                            </div>
                        </div>
                    </div>

                    <div class="rounded-xl border bg-card shadow bg-white">
                        <div class="p-6 border-b"><h3 class="font-semibold text-lg">Sesiones Activas</h3></div>
                        <div class="p-6">
                            <div class="space-y-2">
                                <?php
                                $sesiones = [
                                    ['user' => 'Dr. Carlos Martínez', 'ip' => '192.168.1.100', 'device' => 'Chrome - Windows', 'lastActive' => '5 min ago'],
                                    ['user' => 'María García', 'ip' => '192.168.1.105', 'device' => 'Safari - macOS', 'lastActive' => '12 min ago'],
                                    ['user' => 'Admin Sistema', 'ip' => '192.168.1.1', 'device' => 'Firefox - Linux', 'lastActive' => '2 min ago'],
                                ];
                                foreach($sesiones as $ses):
                                ?>
                                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div>
                                        <p class="font-medium text-sm"><?php echo $ses['user']; ?></p>
                                        <p class="text-xs text-gray-600"><?php echo $ses['device']; ?> • <?php echo $ses['ip']; ?></p>
                                        <p class="text-xs text-gray-500 mt-1">Última actividad: <?php echo $ses['lastActive']; ?></p>
                                    </div>
                                    <button class="inline-flex items-center justify-center rounded-md text-xs font-medium border border-input bg-white hover:bg-red-50 hover:text-red-600 hover:border-red-200 h-8 px-3 text-red-600 transition-colors">Cerrar</button>
                                </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</div>

<script>
    function switchTab(tabId) {
        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        document.getElementById('tab-' + tabId).classList.add('active');
        
        const tabs = ['users', 'catalogs', 'integrations', 'security'];
        tabs.forEach(t => {
            const btn = document.getElementById('btn-' + t);
            if(t === tabId) {
                btn.classList.add('border-blue-600', 'text-blue-600');
                btn.classList.remove('border-transparent', 'text-gray-500');
            } else {
                btn.classList.remove('border-blue-600', 'text-blue-600');
                btn.classList.add('border-transparent', 'text-gray-500');
            }
        });
    }
</script>

<?php include 'layout/footer.php'; ?>

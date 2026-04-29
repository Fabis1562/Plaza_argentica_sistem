<?php
// views/security.php
include 'layout/header.php';
?>

<style>
    .tab-content { display: none; }
    .tab-content.active { display: block; }
</style>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <div class="flex items-center justify-between">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">Seguridad y Accesos</h1>
            <p class="text-gray-500 mt-1">Control y monitoreo de seguridad</p>
        </div>
        <button class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-red-600 text-white hover:bg-red-700 h-10 px-4 py-2">
            <i data-lucide="alert-triangle" class="w-4 h-4 mr-2"></i> Botón de Pánico
        </button>
    </div>

    <!-- Status Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <i data-lucide="shield" class="w-6 h-6 text-green-600"></i>
                </div>
                <div>
                    <p class="text-sm text-gray-600">Sistema de Alarma</p>
                    <p class="font-semibold text-green-600">Activado</p>
                </div>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <i data-lucide="camera" class="w-6 h-6 text-blue-600"></i>
                </div>
                <div>
                    <p class="text-sm text-gray-600">Cámaras Activas</p>
                    <p class="font-semibold">12/12</p>
                </div>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                    <i data-lucide="users" class="w-6 h-6 text-purple-600"></i>
                </div>
                <div>
                    <p class="text-sm text-gray-600">Personal en Turno</p>
                    <p class="font-semibold">2 Guardias</p>
                </div>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                    <i data-lucide="car" class="w-6 h-6 text-orange-600"></i>
                </div>
                <div>
                    <p class="text-sm text-gray-600">Estacionamiento</p>
                    <p class="font-semibold">24/50 lugares</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Real-time Access Log -->
    <div class="grid grid-cols-1 gap-6">
        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-sm">Registro de Accesos en Tiempo Real</h3></div>
            <div class="p-6">
                <div class="space-y-2 max-h-96 overflow-y-auto pr-2">
                    <?php
                    $logs = [
                        ['time' => '14:35', 'person' => 'Dr. Carlos Martínez', 'type' => 'entrada', 'access' => 'Entrada Principal'],
                        ['time' => '14:30', 'person' => 'Visitante: Juan Pérez', 'type' => 'entrada', 'access' => 'Recepción'],
                        ['time' => '14:25', 'person' => 'María García', 'type' => 'salida', 'access' => 'Entrada Principal'],
                        ['time' => '14:20', 'person' => 'Dra. Ana López', 'type' => 'entrada', 'access' => 'Entrada Principal'],
                        ['time' => '14:15', 'person' => 'Visitante: Carlos López', 'type' => 'entrada', 'access' => 'Recepción'],
                        ['time' => '14:10', 'person' => 'Roberto Sánchez', 'type' => 'entrada', 'access' => 'Entrada Personal'],
                    ];
                    foreach($logs as $log):
                    ?>
                    <div class="flex items-start gap-2 p-3 bg-gray-50 rounded-lg text-xs border border-gray-100">
                        <div class="flex-shrink-0 mt-0.5">
                            <i data-lucide="clock" class="w-4 h-4 text-gray-400"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="font-medium text-sm"><?php echo $log['time']; ?></span>
                                <span class="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider
                                    <?php echo $log['type'] === 'entrada' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'; ?>">
                                    <?php echo $log['type']; ?>
                                </span>
                            </div>
                            <p class="text-gray-900 font-medium truncate text-sm"><?php echo $log['person']; ?></p>
                            <p class="text-gray-500 text-xs"><?php echo $log['access']; ?></p>
                        </div>
                    </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </div>

    <!-- Tabs for detailed views -->
    <div class="w-full">
        <div class="flex overflow-x-auto border-b border-gray-200 hide-scrollbar gap-2 mb-6">
            <button onclick="switchTab('accesos')" id="btn-accesos" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-blue-600 text-blue-600">Historial de Accesos</button>
            <button onclick="switchTab('incidentes')" id="btn-incidentes" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Incidentes</button>
            <button onclick="switchTab('rondines')" id="btn-rondines" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Rondines</button>
            <button onclick="switchTab('visitantes')" id="btn-visitantes" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Visitantes</button>
        </div>

        <div id="tab-accesos" class="tab-content active">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Historial de Accesos</h3></div>
                <div class="p-6">
                    <div class="space-y-2">
                        <?php
                        $persons = ['Dr. Carlos Martínez', 'María García', 'Dra. Ana López', 'Visitante'];
                        for($i=0; $i<10; $i++):
                            $time = (14 - $i) . ":" . str_pad(35 - ($i * 5), 2, '0', STR_PAD_LEFT);
                            $person = $persons[$i % 4];
                            $type = ($i % 2 === 0) ? 'entrada' : 'salida';
                        ?>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                                <p class="font-medium text-sm"><?php echo $person; ?></p>
                                <p class="text-xs text-gray-600">Entrada Principal</p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm text-gray-600"><?php echo $time; ?></p>
                                <span class="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold mt-1 uppercase
                                    <?php echo $type === 'entrada' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'; ?>">
                                    <?php echo $type; ?>
                                </span>
                            </div>
                        </div>
                        <?php endfor; ?>
                    </div>
                </div>
            </div>
        </div>

        <div id="tab-incidentes" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Reportes de Incidentes</h3></div>
                <div class="p-6">
                    <div class="space-y-3">
                        <?php
                        $incidentes = [
                            ['date' => '15 Mar 2026', 'type' => 'Alarma de incendio - Falsa', 'severity' => 'low'],
                            ['date' => '10 Mar 2026', 'type' => 'Discusión en estacionamiento', 'severity' => 'medium'],
                            ['date' => '5 Mar 2026', 'type' => 'Acceso no autorizado detectado', 'severity' => 'high'],
                        ];
                        foreach($incidentes as $inc):
                        ?>
                        <div class="p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <div class="flex items-start justify-between mb-3">
                                <div>
                                    <p class="font-medium text-gray-900"><?php echo $inc['type']; ?></p>
                                    <p class="text-sm text-gray-600"><?php echo $inc['date']; ?></p>
                                </div>
                                <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                                    <?php echo $inc['severity'] === 'low' ? 'bg-green-50 text-green-700 border-green-200' : 
                                            ($inc['severity'] === 'medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 'bg-red-50 text-red-700 border-red-200'); ?>">
                                    <?php echo $inc['severity'] === 'low' ? 'Baja' : ($inc['severity'] === 'medium' ? 'Media' : 'Alta'); ?>
                                </span>
                            </div>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-white hover:bg-slate-100 h-8 px-3">
                                Ver Evidencia
                            </button>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <div id="tab-visitantes" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b flex justify-between items-center">
                    <h3 class="font-semibold text-lg">Registro de Visitantes</h3>
                    <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-4">
                        Nuevo Pase
                    </button>
                </div>
                <div class="p-6">
                    <div class="space-y-2">
                        <?php
                        $visitantes = [
                            ['name' => 'Juan Pérez', 'visiting' => 'Dr. Carlos Martínez', 'time' => '14:30', 'status' => 'inside'],
                            ['name' => 'Carlos López', 'visiting' => 'Dra. Ana López', 'time' => '14:15', 'status' => 'inside'],
                            ['name' => 'María Rodríguez', 'visiting' => 'Consultorio 203', 'time' => '13:45', 'status' => 'exited'],
                        ];
                        foreach($visitantes as $v):
                        ?>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                                <p class="font-medium text-sm"><?php echo $v['name']; ?></p>
                                <p class="text-xs text-gray-600">Visitando: <?php echo $v['visiting']; ?></p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm text-gray-600 mb-1"><?php echo $v['time']; ?></p>
                                <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase
                                    <?php echo $v['status'] === 'inside' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-700 border-gray-200'; ?>">
                                    <?php echo $v['status'] === 'inside' ? 'Dentro' : 'Salió'; ?>
                                </span>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>
        
        <div id="tab-rondines" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white p-6 text-center text-gray-500 py-12">
                Módulo de control de rondines en desarrollo.
            </div>
        </div>

    </div>
</div>

<script>
    function switchTab(tabId) {
        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        document.getElementById('tab-' + tabId).classList.add('active');
        
        const tabs = ['accesos', 'incidentes', 'rondines', 'visitantes'];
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

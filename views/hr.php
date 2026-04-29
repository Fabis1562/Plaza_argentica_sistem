<?php
// views/hr.php
include 'layout/header.php';

$employees = [
    ['id' => 1, 'name' => 'Dr. Carlos Martínez', 'position' => 'Médico General', 'department' => 'Medicina', 'status' => 'active'],
    ['id' => 2, 'name' => 'Dra. Ana López', 'position' => 'Cardióloga', 'department' => 'Especialidades', 'status' => 'active'],
    ['id' => 3, 'name' => 'María García', 'position' => 'Recepcionista', 'department' => 'Administración', 'status' => 'active'],
    ['id' => 4, 'name' => 'Roberto Sánchez', 'position' => 'Enfermero', 'department' => 'Enfermería', 'status' => 'vacation'],
    ['id' => 5, 'name' => 'Laura Fernández', 'position' => 'Administradora', 'department' => 'Administración', 'status' => 'active'],
];

function getInitials($name) {
    $parts = explode(' ', $name);
    $initials = '';
    foreach (array_slice($parts, 0, 2) as $part) {
        $initials .= strtoupper(substr($part, 0, 1));
    }
    return $initials;
}
?>

<style>
    .tab-content { display: none; }
    .tab-content.active { display: block; }
</style>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">Recursos Humanos</h1>
            <p class="text-gray-500 mt-1">Gestión integral de personal</p>
        </div>
        <button class="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800">
            Nuevo Empleado
        </button>
    </div>

    <!-- Tabs -->
    <div class="w-full">
        <div class="flex overflow-x-auto border-b border-gray-200 hide-scrollbar gap-2 mb-6">
            <button onclick="switchTab('directorio')" id="btn-directorio" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-blue-600 text-blue-600">Directorio</button>
            <button onclick="switchTab('horarios')" id="btn-horarios" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Horarios</button>
            <button onclick="switchTab('permisos')" id="btn-permisos" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Permisos</button>
            <button onclick="switchTab('evaluaciones')" id="btn-evaluaciones" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Evaluaciones</button>
            <button onclick="switchTab('capacitacion')" id="btn-capacitacion" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Capacitación</button>
            <button onclick="switchTab('nomina')" id="btn-nomina" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Nómina</button>
        </div>

        <!-- Tab: Directorio -->
        <div id="tab-directorio" class="tab-content active">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <?php foreach ($employees as $emp): ?>
                <div class="rounded-xl border bg-card text-card-foreground shadow bg-white hover:shadow-lg transition-shadow cursor-pointer">
                    <div class="p-6">
                        <div class="flex items-start gap-4">
                            <div class="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                <span class="text-xl font-bold text-blue-600"><?php echo getInitials($emp['name']); ?></span>
                            </div>
                            <div class="flex-1 min-w-0">
                                <h3 class="font-semibold text-gray-900 truncate"><?php echo $emp['name']; ?></h3>
                                <p class="text-sm text-gray-600"><?php echo $emp['position']; ?></p>
                                <p class="text-xs text-gray-500 mt-1"><?php echo $emp['department']; ?></p>
                                <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold mt-2 
                                    <?php echo $emp['status'] === 'active' ? 'bg-green-50 text-green-700 border-green-200' : 
                                            ($emp['status'] === 'vacation' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-gray-50 text-gray-700 border-gray-200'); ?>">
                                    <?php echo $emp['status'] === 'active' ? 'Activo' : ($emp['status'] === 'vacation' ? 'Vacaciones' : 'Inactivo'); ?>
                                </span>
                            </div>
                        </div>
                        <div class="flex gap-2 mt-4">
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3 flex-1">Ver</button>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3 flex-1">Editar</button>
                        </div>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Tab: Horarios -->
        <div id="tab-horarios" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Turnos y Disponibilidad</h3></div>
                <div class="p-6">
                    <div class="space-y-3">
                        <?php foreach ($employees as $emp): ?>
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3">
                                <i data-lucide="clock" class="w-5 h-5 text-gray-400"></i>
                                <div>
                                    <p class="font-medium"><?php echo $emp['name']; ?></p>
                                    <p class="text-sm text-gray-600">Lun - Vie: 9:00 AM - 5:00 PM</p>
                                </div>
                            </div>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">
                                Editar Horario
                            </button>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tab: Permisos -->
        <div id="tab-permisos" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Solicitudes de Permisos</h3></div>
                <div class="p-6">
                    <div class="space-y-3">
                        <?php
                        $permisos = [
                            ['employee' => 'Roberto Sánchez', 'type' => 'Vacaciones', 'dates' => '20-24 Mar 2026', 'status' => 'approved'],
                            ['employee' => 'María García', 'type' => 'Permiso Personal', 'dates' => '22 Mar 2026', 'status' => 'pending'],
                        ];
                        foreach($permisos as $p):
                        ?>
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <p class="font-medium"><?php echo $p['employee']; ?></p>
                                <p class="text-sm text-gray-600"><?php echo $p['type']; ?> - <?php echo $p['dates']; ?></p>
                            </div>
                            <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                                <?php echo $p['status'] === 'approved' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'; ?>">
                                <?php echo $p['status'] === 'approved' ? 'Aprobado' : 'Pendiente'; ?>
                            </span>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tab: Evaluaciones -->
        <div id="tab-evaluaciones" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Evaluaciones de Desempeño</h3></div>
                <div class="p-6">
                    <div class="space-y-3">
                        <?php foreach (array_slice($employees, 0, 3) as $emp): ?>
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3">
                                <i data-lucide="award" class="w-5 h-5 text-yellow-500"></i>
                                <div>
                                    <p class="font-medium"><?php echo $emp['name']; ?></p>
                                    <p class="text-sm text-gray-600">Última evaluación: Ene 2026</p>
                                </div>
                            </div>
                            <div class="text-right">
                                <p class="font-semibold text-lg text-green-600">4.5/5</p>
                                <button class="inline-flex items-center justify-center rounded-md text-xs font-medium border border-input bg-background hover:bg-slate-100 h-7 px-2 mt-1">Ver Detalle</button>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tab: Capacitacion -->
        <div id="tab-capacitacion" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Cursos y Certificaciones</h3></div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <?php
                        $cursos = [
                            ['name' => 'Primeros Auxilios', 'date' => '15 Abr 2026', 'participants' => 5],
                            ['name' => 'Atención al Paciente', 'date' => '22 Abr 2026', 'participants' => 8],
                            ['name' => 'Seguridad e Higiene', 'date' => '5 May 2026', 'participants' => 12],
                        ];
                        foreach($cursos as $c):
                        ?>
                        <div class="p-4 border border-gray-200 rounded-lg">
                            <div class="flex items-start gap-3">
                                <div class="w-10 h-10 rounded bg-blue-100 flex items-center justify-center shrink-0">
                                    <i data-lucide="award" class="w-5 h-5 text-blue-600"></i>
                                </div>
                                <div class="flex-1">
                                    <h4 class="font-medium"><?php echo $c['name']; ?></h4>
                                    <p class="text-sm text-gray-600 mt-1"><?php echo $c['date']; ?></p>
                                    <p class="text-xs text-gray-500 mt-1"><?php echo $c['participants']; ?> participantes</p>
                                </div>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tab: Nómina -->
        <div id="tab-nomina" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Resumen de Nómina - Marzo 2026</h3></div>
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        <div class="text-center p-4 bg-blue-50 rounded-lg">
                            <p class="text-sm text-gray-600">Total Nómina</p>
                            <p class="text-2xl font-bold text-blue-600">$125,000</p>
                        </div>
                        <div class="text-center p-4 bg-green-50 rounded-lg">
                            <p class="text-sm text-gray-600">Empleados</p>
                            <p class="text-2xl font-bold text-green-600"><?php echo count($employees); ?></p>
                        </div>
                        <div class="text-center p-4 bg-purple-50 rounded-lg">
                            <p class="text-sm text-gray-600">Promedio</p>
                            <p class="text-2xl font-bold text-purple-600">$25,000</p>
                        </div>
                    </div>

                    <div class="space-y-2">
                        <?php foreach ($employees as $emp): ?>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                                <p class="font-medium"><?php echo $emp['name']; ?></p>
                                <p class="text-sm text-gray-600"><?php echo $emp['position']; ?></p>
                            </div>
                            <div class="text-right">
                                <p class="font-semibold">$25,000</p>
                                <button class="text-blue-600 hover:underline text-xs font-medium">Ver Detalle</button>
                            </div>
                        </div>
                        <?php endforeach; ?>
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
        
        const tabs = ['directorio', 'horarios', 'permisos', 'evaluaciones', 'capacitacion', 'nomina'];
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

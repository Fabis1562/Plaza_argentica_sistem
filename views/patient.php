<?php
include 'layout/header.php';

$userRole = $_SESSION['user_role'] ?? 'admin';
$patientId = $_GET['id'] ?? '1';

// Permissions
$tabPermissions = [
    'paciente' => ['perfil', 'citas', 'recetas', 'estudios', 'pagos', 'documentos'],
    'medico' => ['perfil', 'citas', 'expediente', 'diagnosticos', 'recetas', 'estudios', 'pagos', 'documentos'],
    'recepcionista' => ['perfil', 'citas', 'pagos', 'documentos'],
    'admin' => ['perfil', 'citas', 'expediente', 'diagnosticos', 'recetas', 'estudios', 'pagos', 'documentos'],
];

$allowedTabs = $tabPermissions[$userRole] ?? $tabPermissions['paciente'];

$patientData = [
    'id' => 'PAC-00' . $patientId,
    'name' => 'Juan Pérez García',
    'age' => 45,
    'phone' => '555-0101',
    'email' => 'juan.perez@email.com',
    'address' => 'Calle Principal 123, Buenos Aires',
    'bloodType' => 'O+',
    'allergies' => ['Penicilina', 'Polen'],
    'status' => 'active',
];

function getInitials($name) {
    $parts = explode(' ', $name);
    $initials = '';
    foreach (array_slice($parts, 0, 2) as $part) {
        $initials .= strtoupper(substr($part, 0, 1));
    }
    return $initials;
}

function canView($tab) {
    global $allowedTabs;
    return in_array($tab, $allowedTabs);
}

$tabLabels = [
    'perfil' => 'Perfil',
    'citas' => 'Citas',
    'expediente' => 'Expediente',
    'diagnosticos' => 'Diagnósticos',
    'recetas' => 'Recetas',
    'estudios' => 'Estudios',
    'pagos' => 'Pagos',
    'documentos' => 'Documentos'
];
?>

<div class="p-6 space-y-6 max-w-7xl mx-auto">
    <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
        <div class="p-6">
            <div class="flex flex-col md:flex-row gap-6">
                <div class="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600 shrink-0">
                    <?php echo getInitials($patientData['name']); ?>
                </div>
                
                <div class="flex-1">
                    <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                            <h1 class="text-2xl font-bold text-gray-900"><?php echo htmlspecialchars($patientData['name']); ?></h1>
                            <p class="text-gray-600"><?php echo $patientData['age']; ?> años • ID: <?php echo $patientData['id']; ?></p>
                            <div class="flex gap-2 mt-2">
                                <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-green-50 text-green-700 border-green-200">
                                    Activo
                                </span>
                                <?php if (!empty($patientData['allergies'])): ?>
                                <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 border-red-200">
                                    <i data-lucide="alert-triangle" class="w-3 h-3 mr-1"></i> Alergias
                                </span>
                                <?php endif; ?>
                            </div>
                        </div>

                        <div class="flex flex-wrap gap-2">
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background h-9 px-3 hover:bg-slate-100">
                                <i data-lucide="phone" class="w-4 h-4 mr-2"></i> <?php echo htmlspecialchars($patientData['phone']); ?>
                            </button>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background h-9 px-3 hover:bg-slate-100">
                                <i data-lucide="mail" class="w-4 h-4 mr-2"></i> Email
                            </button>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background h-9 px-3 hover:bg-slate-100">
                                <i data-lucide="message-circle" class="w-4 h-4 mr-2"></i> WhatsApp
                            </button>
                        </div>
                    </div>

                    <div class="flex gap-4 mt-4">
                        <a href="appointments.php" class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white h-10 px-4 py-2 hover:bg-slate-800">
                            <i data-lucide="calendar" class="w-4 h-4 mr-2"></i> Nueva Cita
                        </a>
                        <a href="communication.php" class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background h-10 px-4 py-2 hover:bg-slate-100">
                            <i data-lucide="message-circle" class="w-4 h-4 mr-2"></i> Mensaje
                        </a>
                        <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background h-10 px-4 py-2 hover:bg-slate-100">
                            <i data-lucide="file-text" class="w-4 h-4 mr-2"></i> Historial Completo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="flex overflow-x-auto border-b border-gray-200 hide-scrollbar gap-2 mb-6">
        <?php foreach ($allowedTabs as $index => $tab): ?>
            <button onclick="switchTab('<?php echo $tab; ?>')" id="tab-btn-<?php echo $tab; ?>" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 transition-colors <?php echo $index === 0 ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'; ?>">
                <?php echo $tabLabels[$tab]; ?>
            </button>
        <?php endforeach; ?>
    </div>

    
    <?php if (canView('perfil')): ?>
    <div id="tab-perfil" class="tab-content grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Información Personal</h3></div>
            <div class="p-6 space-y-4">
                <div class="flex items-center gap-3">
                    <i data-lucide="user" class="w-5 h-5 text-gray-400"></i>
                    <div>
                        <p class="text-sm text-gray-600">Nombre Completo</p>
                        <p class="font-medium"><?php echo htmlspecialchars($patientData['name']); ?></p>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <i data-lucide="phone" class="w-5 h-5 text-gray-400"></i>
                    <div>
                        <p class="text-sm text-gray-600">Teléfono</p>
                        <p class="font-medium"><?php echo htmlspecialchars($patientData['phone']); ?></p>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <i data-lucide="mail" class="w-5 h-5 text-gray-400"></i>
                    <div>
                        <p class="text-sm text-gray-600">Email</p>
                        <p class="font-medium"><?php echo htmlspecialchars($patientData['email']); ?></p>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <i data-lucide="map-pin" class="w-5 h-5 text-gray-400"></i>
                    <div>
                        <p class="text-sm text-gray-600">Dirección</p>
                        <p class="font-medium"><?php echo htmlspecialchars($patientData['address']); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Información Médica</h3></div>
            <div class="p-6 space-y-4">
                <div>
                    <p class="text-sm text-gray-600">Tipo de Sangre</p>
                    <p class="font-medium text-lg"><?php echo htmlspecialchars($patientData['bloodType']); ?></p>
                </div>
                <div>
                    <p class="text-sm text-gray-600 mb-1">Alergias</p>
                    <div class="flex gap-2">
                        <?php foreach ($patientData['allergies'] as $allergy): ?>
                            <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 border-red-200">
                                <?php echo htmlspecialchars($allergy); ?>
                            </span>
                        <?php endforeach; ?>
                    </div>
                </div>
                <div>
                    <p class="text-sm text-gray-600">Edad</p>
                    <p class="font-medium"><?php echo $patientData['age']; ?> años</p>
                </div>
            </div>
        </div>
    </div>
    <?php endif; ?>

    <?php if (canView('citas')): ?>
    <div id="tab-citas" class="tab-content hidden space-y-4">
        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Historial de Citas</h3></div>
            <div class="p-6 space-y-3">
                <?php
                $citas = [
                    ['date' => '18 Mar 2026', 'time' => '10:00', 'doctor' => 'Dr. Carlos Martínez', 'type' => 'Consulta General', 'status' => 'Programada'],
                    ['date' => '15 Mar 2026', 'time' => '09:00', 'doctor' => 'Dr. Carlos Martínez', 'type' => 'Consulta General', 'status' => 'Completada'],
                ];
                foreach($citas as $cita):
                ?>
                <div class="flex flex-wrap items-center justify-between p-4 bg-gray-50 rounded-lg gap-4">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                            <i data-lucide="calendar" class="w-6 h-6 text-blue-600"></i>
                        </div>
                        <div>
                            <p class="font-medium"><?php echo htmlspecialchars($cita['doctor']); ?></p>
                            <p class="text-sm text-gray-600"><?php echo htmlspecialchars($cita['type']); ?></p>
                            <p class="text-sm text-gray-500"><?php echo htmlspecialchars($cita['date']); ?> • <?php echo htmlspecialchars($cita['time']); ?></p>
                        </div>
                    </div>
                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold <?php echo $cita['status'] === 'Completada' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'; ?>">
                        <?php echo htmlspecialchars($cita['status']); ?>
                    </span>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>
    <?php endif; ?>

    <?php if (canView('expediente')): ?>
    <div id="tab-expediente" class="tab-content hidden space-y-4">
        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 border-b flex justify-between items-center">
                <h3 class="font-semibold text-lg">Expediente Médico</h3>
                <?php if ($userRole === 'medico' || $userRole === 'admin'): ?>
                <a href="consultation.php" class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white h-9 px-4 hover:bg-slate-800">
                    <i data-lucide="file-text" class="w-4 h-4 mr-2"></i> Nuevo Registro
                </a>
                <?php endif; ?>
            </div>
            <div class="p-6">
                <div class="relative">
                    <div class="absolute left-6 top-0 bottom-0 w-px bg-gray-200"></div>
                    <div class="space-y-6 relative">
                        <?php
                        $registros = [
                            ['date' => '15 Mar 2026', 'doctor' => 'Dr. Carlos Martínez', 'type' => 'Consulta', 'diagnosis' => 'Gripe común', 'notes' => 'Paciente presenta síntomas de gripe. Se prescribe tratamiento.'],
                            ['date' => '10 Mar 2026', 'doctor' => 'Dra. Ana López', 'type' => 'Estudio', 'diagnosis' => 'Electrocardiograma normal', 'notes' => 'Resultados dentro de parámetros normales.']
                        ];
                        foreach($registros as $reg):
                        ?>
                        <div class="relative pl-16">
                            <div class="absolute left-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white z-10 shadow-sm">
                                <i data-lucide="activity" class="w-5 h-5 text-blue-600"></i>
                            </div>
                            <div class="bg-gray-50 rounded-lg p-5 border border-gray-100">
                                <div class="flex items-start justify-between mb-3">
                                    <div>
                                        <p class="font-semibold text-gray-900 text-lg"><?php echo htmlspecialchars($reg['diagnosis']); ?></p>
                                        <p class="text-sm text-gray-600 font-medium"><?php echo htmlspecialchars($reg['doctor']); ?></p>
                                    </div>
                                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-white">
                                        <?php echo htmlspecialchars($reg['type']); ?>
                                    </span>
                                </div>
                                <p class="text-sm text-gray-700 mb-3 leading-relaxed"><?php echo htmlspecialchars($reg['notes']); ?></p>
                                <div class="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                    <i data-lucide="clock" class="w-3.5 h-3.5"></i> <?php echo htmlspecialchars($reg['date']); ?>
                                </div>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <?php endif; ?>

    <div id="tab-diagnosticos" class="tab-content hidden"><p>Módulo de Diagnósticos en construcción...</p></div>
    <div id="tab-recetas" class="tab-content hidden"><p>Módulo de Recetas en construcción...</p></div>
    <div id="tab-estudios" class="tab-content hidden"><p>Módulo de Estudios en construcción...</p></div>
    <div id="tab-pagos" class="tab-content hidden"><p>Módulo de Pagos en construcción...</p></div>
    <div id="tab-documentos" class="tab-content hidden"><p>Módulo de Documentos en construcción...</p></div>

</div>

<script>
    function switchTab(tabId) {
        document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
        
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('border-blue-600', 'text-blue-600');
            btn.classList.add('border-transparent', 'text-gray-500');
        });
        
        const targetContent = document.getElementById('tab-' + tabId);
        if(targetContent) targetContent.classList.remove('hidden');
        
        const targetBtn = document.getElementById('tab-btn-' + tabId);
        if(targetBtn) {
            targetBtn.classList.add('border-blue-600', 'text-blue-600');
            targetBtn.classList.remove('border-transparent', 'text-gray-500');
        }
    }
    
    const style = document.createElement('style');
    style.textContent = `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    `;
    document.head.appendChild(style);
</script>

<?php include 'layout/footer.php'; ?>

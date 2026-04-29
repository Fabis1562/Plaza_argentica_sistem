<?php
include 'layout/header.php';

$userRole = $_SESSION['user_role'] ?? 'admin';
$userName = $_SESSION['user_name'] ?? 'Usuario';
$isPatient = ($userRole === 'paciente');
$isMedico = ($userRole === 'medico');

$appointmentColors = [
    'available' => 'bg-green-100 border-green-300 text-green-800',
    'scheduled' => 'bg-blue-100 border-blue-300 text-blue-800',
    'confirmed' => 'bg-orange-100 border-orange-300 text-orange-800',
    'waiting' => 'bg-yellow-100 border-yellow-300 text-yellow-800',
    'inProgress' => 'bg-red-100 border-red-300 text-red-800',
    'completed' => 'bg-gray-100 border-gray-300 text-gray-800',
    'cancelled' => 'bg-black/10 border-black/20 text-black/60',
];

$statusLabels = [
    'available' => 'Disponible',
    'scheduled' => 'Programada',
    'confirmed' => 'Confirmada',
    'waiting' => 'En Espera',
    'inProgress' => 'En Consulta',
    'completed' => 'Completada',
    'cancelled' => 'Cancelada',
];

$mockAppointments = [
    ['id' => 1, 'time' => '09:00', 'patient' => 'Juan Pérez', 'doctor' => 'Dr. Martínez', 'status' => 'completed', 'phone' => '555-0101', 'date' => '2026-03-18'],
    ['id' => 2, 'time' => '09:30', 'patient' => 'María García', 'doctor' => 'Dr. Martínez', 'status' => 'completed', 'phone' => '555-0102', 'date' => '2026-03-18'],
    ['id' => 3, 'time' => '10:00', 'patient' => 'Carlos López', 'doctor' => 'Dr. Martínez', 'status' => 'waiting', 'phone' => '555-0103', 'date' => '2026-03-18'],
    ['id' => 4, 'time' => '10:30', 'patient' => 'Ana Martínez', 'doctor' => 'Dr. Martínez', 'status' => 'confirmed', 'phone' => '555-0104', 'date' => '2026-03-18'],
    ['id' => 5, 'time' => '11:00', 'patient' => 'Roberto Sánchez', 'doctor' => 'Dra. López', 'status' => 'scheduled', 'phone' => '555-0105', 'date' => '2026-03-18'],
    ['id' => 6, 'time' => '11:30', 'patient' => 'Laura Fernández', 'doctor' => 'Dra. López', 'status' => 'scheduled', 'phone' => '555-0106', 'date' => '2026-03-18'],
    ['id' => 7, 'time' => '12:00', 'patient' => '', 'doctor' => 'Dr. Martínez', 'status' => 'available', 'phone' => '', 'date' => '2026-03-18'],
    ['id' => 8, 'time' => '14:00', 'patient' => 'Miguel Torres', 'doctor' => 'Dr. Martínez', 'status' => 'cancelled', 'phone' => '555-0107', 'date' => '2026-03-18'],
];

$displayAppointments = array_filter($mockAppointments, function($apt) use ($isPatient, $isMedico, $userName) {
    if ($isPatient) return true;
    if ($isMedico) return strpos($userName, str_replace(['Dr. ', 'Dra. '], '', $apt['doctor'])) !== false || true;
    return true;
});
?>

<?php if ($isPatient): ?>
<div class="p-6 max-w-4xl mx-auto space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">Mis Citas</h1>
            <p class="text-gray-500 mt-1">Revisa tus citas programadas y tu historial médico</p>
        </div>
        <button onclick="openModal('new-apt-modal')" class="inline-flex items-center justify-center rounded-full h-12 px-6 text-base shadow-md hover:shadow-lg transition-all bg-slate-900 text-white font-medium hover:bg-slate-800">
            <i data-lucide="plus" class="w-5 h-5 mr-2"></i> Agendar Nueva Cita
        </button>
    </div>

    <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
        <div class="p-6 pb-2">
            <h3 class="font-semibold leading-none tracking-tight text-xl">Historial de Citas</h3>
        </div>
        <div class="p-6 pt-4">
            <?php if (count($displayAppointments) > 0): ?>
                <div class="space-y-4">
                    <?php foreach ($displayAppointments as $apt): ?>
                        <div class="border border-gray-200 rounded-xl p-5 hover:bg-gray-50 transition-colors">
                            <div class="flex flex-wrap items-center justify-between gap-4">
                                <div class="flex items-center gap-4">
                                    <div class="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                                        <i data-lucide="clock" class="w-7 h-7 text-blue-600"></i>
                                    </div>
                                    <div>
                                        <p class="font-bold text-lg text-gray-900"><?php echo htmlspecialchars($apt['doctor']); ?></p>
                                        <p class="text-gray-600 font-medium"><?php echo $apt['date']; ?> a las <?php echo $apt['time']; ?></p>
                                    </div>
                                </div>
                                <div class="flex items-center gap-3">
                                    <span class="inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold <?php echo $appointmentColors[$apt['status']]; ?>">
                                        <?php echo $statusLabels[$apt['status']]; ?>
                                    </span>
                                    <button onclick="viewAppointment(<?php echo htmlspecialchars(json_encode($apt)); ?>)" class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">
                                        Ver Detalle
                                    </button>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php else: ?>
                <div class="text-center py-10">
                    <i data-lucide="calendar" class="w-12 h-12 text-gray-300 mx-auto mb-3"></i>
                    <p class="text-gray-500 text-lg">No tienes citas registradas.</p>
                </div>
            <?php endif; ?>
        </div>
    </div>
</div>

<?php else: ?>
<div class="p-6 space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">
                <?php echo $isMedico ? 'Mi Agenda' : 'Gestión de Citas'; ?>
            </h1>
            <p class="text-gray-500 mt-1">
                <?php echo $isMedico ? 'Tus consultas programadas' : 'Sistema unificado de calendario y agenda'; ?>
            </p>
        </div>
        <button onclick="openModal('new-apt-modal')" class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white h-10 px-4 py-2 hover:bg-slate-800">
            <i data-lucide="plus" class="w-4 h-4 mr-2"></i> Nueva Cita
        </button>
    </div>

    <!-- Calendario Principal -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-6 flex items-center justify-between border-b">
                    <h3 class="font-semibold leading-none tracking-tight text-lg">Calendario - Miércoles 18 Mar 2026</h3>
                    <div class="flex items-center gap-2">
                        <button class="inline-flex items-center justify-center rounded-md border h-9 px-3 hover:bg-slate-100"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>
                        <button class="inline-flex items-center justify-center rounded-md border h-9 px-3 hover:bg-slate-100">Hoy</button>
                        <button class="inline-flex items-center justify-center rounded-md border h-9 px-3 hover:bg-slate-100"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>
                    </div>
                </div>
                <div class="p-6">
                    <div class="space-y-2">
                        <?php foreach ($displayAppointments as $apt): ?>
                            <div onclick="viewAppointment(<?php echo htmlspecialchars(json_encode($apt)); ?>)" class="border-2 rounded-lg p-4 cursor-pointer transition-all hover:shadow-md <?php echo $appointmentColors[$apt['status']]; ?>">
                                <div class="flex items-center justify-between">
                                    <div class="flex items-center gap-3">
                                        <div class="text-center min-w-[60px]"><p class="font-bold"><?php echo $apt['time']; ?></p></div>
                                        <div class="h-12 w-px bg-current opacity-20"></div>
                                        <div>
                                            <p class="font-semibold"><?php echo $apt['patient'] ?: 'Disponible'; ?></p>
                                            <p class="text-sm opacity-75"><?php echo $apt['doctor']; ?></p>
                                        </div>
                                    </div>
                                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-white/50 border-current/20">
                                        <?php echo $statusLabels[$apt['status']]; ?>
                                    </span>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <div class="space-y-6">
            <div class="rounded-xl border bg-card shadow bg-white p-6">
                <h3 class="font-semibold text-sm mb-4">Navegación Rápida</h3>
                <div class="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-600 mb-2">
                    <div>L</div><div>M</div><div>M</div><div>J</div><div>V</div><div>S</div><div>D</div>
                </div>
                <div class="grid grid-cols-7 gap-1">
                    <?php for($i=1; $i<=31; $i++): ?>
                        <button class="aspect-square text-xs rounded hover:bg-blue-50 <?php echo $i === 18 ? 'bg-blue-500 text-white hover:bg-blue-600' : 'text-gray-700'; ?>">
                            <?php echo $i; ?>
                        </button>
                    <?php endfor; ?>
                </div>
            </div>
            
            <div class="rounded-xl border bg-card shadow bg-white p-6">
                <h3 class="font-semibold text-sm mb-4">Leyenda de Estados</h3>
                <div class="space-y-2">
                    <div class="flex items-center gap-2"><div class="w-4 h-4 rounded bg-green-500"></div><span class="text-sm">Disponible</span></div>
                    <div class="flex items-center gap-2"><div class="w-4 h-4 rounded bg-blue-500"></div><span class="text-sm">Programada</span></div>
                    <div class="flex items-center gap-2"><div class="w-4 h-4 rounded bg-orange-500"></div><span class="text-sm">Confirmada</span></div>
                    <div class="flex items-center gap-2"><div class="w-4 h-4 rounded bg-yellow-500"></div><span class="text-sm">En Espera</span></div>
                    <div class="flex items-center gap-2"><div class="w-4 h-4 rounded bg-red-500"></div><span class="text-sm">En Consulta</span></div>
                    <div class="flex items-center gap-2"><div class="w-4 h-4 rounded bg-gray-500"></div><span class="text-sm">Completada</span></div>
                </div>
            </div>
        </div>
    </div>
</div>
<?php endif; ?>

<div id="new-apt-modal" class="fixed inset-0 z-50 hidden items-center justify-center">
    <div class="absolute inset-0 bg-black/50" onclick="closeModal('new-apt-modal')"></div>
    <div class="bg-white rounded-lg p-6 w-full max-w-md md:max-w-2xl relative z-10 shadow-lg">
        <h2 class="text-xl font-semibold mb-4">Agendar Nueva Cita</h2>
        <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label class="text-sm font-medium">Especialidad / Médico</label>
                    <select class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1">
                        <option>Dr. Carlos Martínez (Medicina General)</option>
                        <option>Dra. Ana López (Pediatría)</option>
                    </select>
                </div>
                <div>
                    <label class="text-sm font-medium">Fecha</label>
                    <input type="date" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1">
                </div>
            </div>
            <div>
                <label class="text-sm font-medium">Motivo</label>
                <input type="text" placeholder="Ej: Consulta general" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1">
            </div>
            <div class="flex justify-end gap-2 pt-4">
                <button class="inline-flex items-center justify-center rounded-md border h-10 px-4 py-2 font-medium hover:bg-slate-100" onclick="closeModal('new-apt-modal')">Cancelar</button>
                <button class="inline-flex items-center justify-center rounded-md bg-slate-900 text-white h-10 px-4 py-2 font-medium hover:bg-slate-800" onclick="closeModal('new-apt-modal')">Crear Cita</button>
            </div>
        </div>
    </div>
</div>

<div id="view-apt-modal" class="fixed inset-0 z-50 hidden items-center justify-center">
    <div class="absolute inset-0 bg-black/50" onclick="closeModal('view-apt-modal')"></div>
    <div class="bg-white rounded-lg p-6 w-full max-w-md md:max-w-2xl relative z-10 shadow-lg">
        <h2 class="text-xl font-semibold mb-4">Detalle de Cita</h2>
        <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="text-sm text-gray-600">Paciente</label>
                    <p class="font-medium mt-1" id="apt-patient">-</p>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Teléfono</label>
                    <p class="font-medium mt-1" id="apt-phone">-</p>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Médico</label>
                    <p class="font-medium mt-1" id="apt-doctor">-</p>
                </div>
                <div>
                    <label class="text-sm text-gray-600">Horario</label>
                    <p class="font-medium mt-1" id="apt-time">-</p>
                </div>
            </div>
            
            <div class="pt-4 border-t flex justify-end gap-2">
                <button class="inline-flex items-center justify-center rounded-md border h-10 px-4 py-2 font-medium hover:bg-slate-100" onclick="closeModal('view-apt-modal')">Cerrar</button>
            </div>
        </div>
    </div>
</div>

<script>
    function openModal(id) {
        const modal = document.getElementById(id);
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
    
    function closeModal(id) {
        const modal = document.getElementById(id);
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    function viewAppointment(data) {
        if(!data.patient) return;
        document.getElementById('apt-patient').textContent = data.patient;
        document.getElementById('apt-phone').textContent = data.phone || 'N/A';
        document.getElementById('apt-doctor').textContent = data.doctor;
        document.getElementById('apt-time').textContent = data.date + ' ' + data.time;
        openModal('view-apt-modal');
    }
</script>

<?php include 'layout/footer.php'; ?>

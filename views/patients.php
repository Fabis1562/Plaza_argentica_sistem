<?php
// views/patients.php
include 'layout/header.php';

$userRole = $_SESSION['user_role'] ?? 'admin';
$userName = $_SESSION['user_name'] ?? 'Usuario';
$isMedico = ($userRole === 'medico');

$mockPatients = [
    ['id' => '1', 'name' => 'Juan Pérez García', 'age' => 45, 'phone' => '555-0101', 'email' => 'juan.perez@email.com', 'lastVisit' => '10 Mar 2026', 'nextVisit' => '18 Mar 2026', 'status' => 'active', 'doctor' => 'Dr. Carlos Martínez'],
    ['id' => '2', 'name' => 'María García López', 'age' => 34, 'phone' => '555-0102', 'email' => 'mgarcia@email.com', 'lastVisit' => '15 Feb 2026', 'nextVisit' => '20 Mar 2026', 'status' => 'active', 'doctor' => 'Dr. Carlos Martínez'],
    ['id' => '3', 'name' => 'Carlos López', 'age' => 60, 'phone' => '555-0103', 'email' => 'clopez@email.com', 'lastVisit' => '01 Mar 2026', 'nextVisit' => '18 Mar 2026', 'status' => 'chronic', 'doctor' => 'Dr. Carlos Martínez'],
    ['id' => '4', 'name' => 'Ana Martínez', 'age' => 28, 'phone' => '555-0104', 'email' => 'ana.m@email.com', 'lastVisit' => '12 Jan 2026', 'nextVisit' => '18 Mar 2026', 'status' => 'active', 'doctor' => 'Dra. López'],
    ['id' => '5', 'name' => 'Roberto Sánchez', 'age' => 52, 'phone' => '555-0105', 'email' => 'roberto.s@email.com', 'lastVisit' => '05 Mar 2026', 'nextVisit' => '18 Mar 2026', 'status' => 'inactive', 'doctor' => 'Dr. Carlos Martínez'],
];

// Filtrado de lado del servidor (opcional, en un caso real se hace en la DB)
$displayPatients = array_filter($mockPatients, function($p) use ($isMedico, $userName) {
    if ($isMedico) {
        $lastName = str_replace(['Dr. ', 'Dra. '], '', $p['doctor']);
        return strpos($userName, $lastName) !== false || true; // true para demostración
    }
    return true;
});

function getInitials($name) {
    $parts = explode(' ', $name);
    $initials = '';
    foreach (array_slice($parts, 0, 2) as $part) {
        $initials .= strtoupper(substr($part, 0, 1));
    }
    return $initials;
}

$statusStyles = [
    'active' => 'bg-green-50 text-green-700 border-green-200',
    'chronic' => 'bg-orange-50 text-orange-700 border-orange-200',
    'inactive' => 'bg-gray-50 text-gray-700 border-gray-200',
];

$statusLabels = [
    'active' => 'Activo',
    'chronic' => 'Crónico',
    'inactive' => 'Inactivo',
];
?>

<div class="p-6 space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">
                <?php echo $isMedico ? 'Mis Pacientes' : 'Directorio de Pacientes'; ?>
            </h1>
            <p class="text-gray-500 mt-1">
                <?php echo $isMedico ? 'Gestiona los expedientes de tus pacientes asignados' : 'Gestión central de expedientes médicos y registros'; ?>
            </p>
        </div>
        <button class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white h-10 px-4 py-2 hover:bg-slate-800 shadow-sm shrink-0">
            <i data-lucide="user-plus" class="w-4 h-4 mr-2"></i> Registrar Paciente
        </button>
    </div>

    <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
        <div class="p-6">
            <div class="flex flex-col md:flex-row gap-4 justify-between">
                <div class="relative flex-1 max-w-md">
                    <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"></i>
                    <input type="text" id="searchInput" placeholder="Buscar por nombre, correo o teléfono..." onkeyup="filterPatients()" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                </div>
                <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background h-10 px-4 py-2 hover:bg-slate-100 shrink-0 gap-2">
                    <i data-lucide="filter" class="w-4 h-4"></i> Filtros
                </button>
            </div>
        </div>
    </div>

    <!-- Patient Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="patientsGrid">
        <?php foreach ($displayPatients as $patient): ?>
            <div class="patient-card rounded-xl border bg-card text-card-foreground hover:shadow-lg transition-shadow border-gray-200 overflow-hidden flex flex-col bg-white" data-search="<?php echo strtolower($patient['name'] . ' ' . $patient['phone'] . ' ' . $patient['email']); ?>">
                <div class="p-5 flex-1">
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-lg font-bold text-blue-600 shrink-0">
                                <?php echo getInitials($patient['name']); ?>
                            </div>
                            <div>
                                <h3 class="font-bold text-gray-900 leading-tight patient-name"><?php echo htmlspecialchars($patient['name']); ?></h3>
                                <p class="text-sm text-gray-500"><?php echo $patient['age']; ?> años • ID: PAC-00<?php echo $patient['id']; ?></p>
                            </div>
                        </div>
                        <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold <?php echo $statusStyles[$patient['status']]; ?>">
                            <?php echo $statusLabels[$patient['status']]; ?>
                        </span>
                    </div>

                    <div class="space-y-2 mb-4">
                        <div class="flex items-center gap-2 text-sm text-gray-600">
                            <i data-lucide="phone" class="w-4 h-4 text-gray-400"></i>
                            <?php echo htmlspecialchars($patient['phone']); ?>
                        </div>
                        <div class="flex items-center gap-2 text-sm text-gray-600">
                            <i data-lucide="mail" class="w-4 h-4 text-gray-400"></i>
                            <span class="truncate"><?php echo htmlspecialchars($patient['email']); ?></span>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-2 text-xs p-3 bg-slate-50 rounded-lg">
                        <div>
                            <p class="text-gray-500 mb-0.5">Última Visita</p>
                            <p class="font-medium text-gray-900"><?php echo htmlspecialchars($patient['lastVisit']); ?></p>
                        </div>
                        <div>
                            <p class="text-gray-500 mb-0.5">Próxima Visita</p>
                            <p class="font-medium text-gray-900"><?php echo htmlspecialchars($patient['nextVisit'] ?: 'No programada'); ?></p>
                        </div>
                    </div>
                </div>
                <div class="bg-gray-50 border-t p-3">
                    <a href="patient.php?id=<?php echo $patient['id']; ?>" class="inline-flex items-center whitespace-nowrap rounded-md text-sm h-10 px-4 py-2 w-full text-blue-600 hover:text-blue-800 hover:bg-blue-50 font-medium justify-between group transition-colors">
                        Abrir Expediente
                        <i data-lucide="chevron-right" class="w-4 h-4 text-blue-400 group-hover:text-blue-600 transition-colors"></i>
                    </a>
                </div>
            </div>
        <?php endforeach; ?>
    </div>

    <div id="noResults" class="hidden text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
        <p class="text-gray-500 text-lg">No se encontraron pacientes que coincidan con la búsqueda.</p>
    </div>
</div>

<script>
    function filterPatients() {
        const query = document.getElementById('searchInput').value.toLowerCase();
        const cards = document.querySelectorAll('.patient-card');
        let visibleCount = 0;

        cards.forEach(card => {
            const searchableText = card.getAttribute('data-search');
            if (searchableText.includes(query)) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        document.getElementById('noResults').style.display = visibleCount === 0 ? 'block' : 'none';
    }
</script>

<?php include 'layout/footer.php'; ?>

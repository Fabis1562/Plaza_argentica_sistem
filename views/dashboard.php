<?php
// views/dashboard.php
include 'layout/header.php';

$userRole = $_SESSION['user_role'] ?? 'admin';
$userName = $_SESSION['user_name'] ?? 'Usuario';

// Array de meses en español para la fecha actual
$meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
$dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
$fecha_actual = $dias[date('w')] . ', ' . date('j') . ' de ' . $meses[date('n') - 1] . ' de ' . date('Y');
?>

<div class="p-6 space-y-6">
    <!-- Header -->
    <div>
        <h1 class="text-3xl font-bold text-gray-900">
            Bienvenido, <?php echo htmlspecialchars($userName); ?>
        </h1>
        <p class="text-gray-500 mt-1">
            <?php echo $fecha_actual; ?>
        </p>
    </div>

    <!-- Role-based Dashboard Views -->
    <?php if ($userRole === 'paciente'): ?>
        <div class="space-y-8">
            <section>
                <h2 class="text-xl font-bold text-gray-800 mb-4 px-1">¿Qué necesitas hacer hoy?</h2>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <a href="appointments.php" class="inline-flex items-center justify-center whitespace-nowrap text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-slate-900 text-slate-50 hover:bg-slate-900/90 h-20 sm:h-24 rounded-2xl shadow-md hover:shadow-lg">
                        <i data-lucide="calendar" class="w-8 h-8 mr-3"></i> Agendar Nueva Cita
                    </a>
                    <a href="prescriptions.php" class="inline-flex items-center justify-center whitespace-nowrap text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring border border-blue-200 bg-background hover:bg-blue-50 hover:text-blue-700 text-gray-700 h-20 sm:h-24 rounded-2xl shadow-sm hover:shadow-md">
                        <i data-lucide="file-text" class="w-8 h-8 mr-3 text-blue-600"></i> Ver mis Recetas
                    </a>
                    <a href="communication.php" class="inline-flex items-center justify-center whitespace-nowrap text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring border border-blue-200 bg-background hover:bg-blue-50 hover:text-blue-700 text-gray-700 h-20 sm:h-24 rounded-2xl shadow-sm hover:shadow-md">
                        <i data-lucide="message-square" class="w-8 h-8 mr-3 text-blue-600"></i> Mensaje al Doctor
                    </a>
                </div>
            </section>
        </div>
    <?php elseif ($userRole === 'medico'): ?>
        <div class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                <!-- KPI Cards... -->
                <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
                    <p class="text-sm font-medium text-gray-600 mb-3">Citas Hoy</p>
                    <p class="text-3xl font-bold text-blue-600">8</p>
                    <p class="text-sm text-gray-600 mt-1">6 confirmadas</p>
                </div>
                <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
                    <p class="text-sm font-medium text-gray-600 mb-3">En Espera</p>
                    <p class="text-3xl font-bold text-orange-600">3</p>
                    <p class="text-sm text-gray-600 mt-1">Tiempo prom: 12 min</p>
                </div>
            </div>
            <!-- More content similar to the TSX -->
        </div>
    <?php elseif ($userRole === 'recepcionista'): ?>
        <div class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                <!-- KPI Cards... -->
                <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
                    <p class="text-sm font-medium text-gray-600 mb-3">Confirmadas</p>
                    <p class="text-3xl font-bold text-green-600">24</p>
                </div>
            </div>
        </div>
    <?php elseif ($userRole === 'admin'): ?>
        <div class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                <!-- Global KPIs -->
                <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
                    <p class="text-sm font-medium text-gray-600 mb-3">Ocupación de Locales</p>
                    <p class="text-3xl font-bold text-blue-600">85%</p>
                    <div class="flex items-center gap-1 text-green-600 mt-1">
                        <i data-lucide="trending-up" class="w-4 h-4"></i> <p class="text-sm">+5% vs mes</p>
                    </div>
                </div>
                <!-- Other KPIs... -->
            </div>

            <!-- Charts using Chart.js -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                    <div class="p-6 pb-2">
                        <h3 class="font-semibold leading-none tracking-tight">Tendencia de Citas (7 días)</h3>
                    </div>
                    <div class="p-6">
                        <canvas id="lineChart" width="100" height="40"></canvas>
                    </div>
                </div>
                <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                    <div class="p-6 pb-2">
                        <h3 class="font-semibold leading-none tracking-tight">Ingresos por Día</h3>
                    </div>
                    <div class="p-6">
                        <canvas id="barChart" width="100" height="40"></canvas>
                    </div>
                </div>
            </div>

            <!-- Chart.js Script -->
            <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
            <script>
                document.addEventListener('DOMContentLoaded', function() {
                    const ctxLine = document.getElementById('lineChart').getContext('2d');
                    new Chart(ctxLine, {
                        type: 'line',
                        data: {
                            labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                            datasets: [{
                                label: 'Citas',
                                data: [12, 15, 10, 18, 14, 8, 5],
                                borderColor: '#3b82f6',
                                tension: 0.1
                            }]
                        }
                    });

                    const ctxBar = document.getElementById('barChart').getContext('2d');
                    new Chart(ctxBar, {
                        type: 'bar',
                        data: {
                            labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                            datasets: [{
                                label: 'Ingresos',
                                data: [12, 15, 10, 18, 14, 8, 5],
                                backgroundColor: '#10b981'
                            }]
                        }
                    });
                });
            </script>
        </div>
    <?php endif; ?>
</div>

<?php include 'layout/footer.php'; ?>

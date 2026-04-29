<?php
// views/reports.php
include 'layout/header.php';

// Verificamos si el usuario es médico para ajustar la vista
$isMedico = isset($_SESSION['user_role']) && $_SESSION['user_role'] === 'medico';

// Datos para Gráficas
$occupancyData = [
    ['day' => 'Lun', 'value' => 85],
    ['day' => 'Mar', 'value' => 90],
    ['day' => 'Mié', 'value' => 78],
    ['day' => 'Jue', 'value' => 92],
    ['day' => 'Vie', 'value' => 88],
    ['day' => 'Sáb', 'value' => 65],
    ['day' => 'Dom', 'value' => 45],
];

$incomeData = $isMedico ? [
    ['month' => 'Ene', 'income' => 45000],
    ['month' => 'Feb', 'income' => 52000],
    ['month' => 'Mar', 'income' => 58000],
] : [
    ['month' => 'Ene', 'income' => 2100000],
    ['month' => 'Feb', 'income' => 2300000],
    ['month' => 'Mar', 'income' => 2400000],
];

$specialtyData = $isMedico ? [
    ['name' => 'Consultas 1ra vez', 'value' => 40],
    ['name' => 'Seguimientos', 'value' => 35],
    ['name' => 'Procedimientos', 'value' => 25],
] : [
    ['name' => 'Medicina General', 'value' => 35],
    ['name' => 'Cardiología', 'value' => 20],
    ['name' => 'Pediatría', 'value' => 18],
    ['name' => 'Odontología', 'value' => 15],
    ['name' => 'Otros', 'value' => 12],
];

$quarterlyData = $isMedico ? [
    ['quarter' => 'Q1 2025', 'value' => 130000],
    ['quarter' => 'Q2 2025', 'value' => 145000],
    ['quarter' => 'Q3 2025', 'value' => 152000],
    ['quarter' => 'Q4 2025', 'value' => 168000],
] : [
    ['quarter' => 'Q1 2025', 'value' => 6200000],
    ['quarter' => 'Q2 2025', 'value' => 6800000],
    ['quarter' => 'Q3 2025', 'value' => 7100000],
    ['quarter' => 'Q4 2025', 'value' => 7500000],
];
?>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <div>
        <h1 class="text-3xl font-bold text-gray-900">
            <?php echo $isMedico ? 'Mis Estadísticas' : 'Reportes y Analítica'; ?>
        </h1>
        <p class="text-gray-500 mt-1">
            <?php echo $isMedico ? 'Rendimiento y métricas de tu consultorio' : 'Inteligencia de negocios y métricas clínicas'; ?>
        </p>
    </div>

    <!-- Filters -->
    <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label class="text-sm font-medium text-gray-700 mb-2 block">Tipo de Reporte</label>
                <select class="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="medical">Desempeño Clínico</option>
                    <option value="financial">Financiero</option>
                    <?php if(!$isMedico): ?>
                    <option value="commercial">Comercial</option>
                    <option value="hr">RRHH</option>
                    <option value="operational">Operativo</option>
                    <?php endif; ?>
                </select>
            </div>
            <div>
                <label class="text-sm font-medium text-gray-700 mb-2 block">Período</label>
                <select class="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="week">Esta Semana</option>
                    <option value="month" selected>Este Mes</option>
                    <option value="quarter">Este Trimestre</option>
                    <option value="year">Este Año</option>
                </select>
            </div>
        </div>
    </div>

    <!-- Global KPIs -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
            <h3 class="text-sm font-medium text-gray-600 mb-2">Ocupación</h3>
            <p class="text-3xl font-bold text-blue-600">85%</p>
            <div class="flex items-center gap-1 text-green-600 mt-2">
                <i data-lucide="trending-up" class="w-4 h-4"></i>
                <p class="text-sm">+5% vs mes anterior</p>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
            <h3 class="text-sm font-medium text-gray-600 mb-2">Ingresos del Mes</h3>
            <p class="text-3xl font-bold text-green-600"><?php echo $isMedico ? '$58,000' : '$2.4M'; ?></p>
            <div class="flex items-center gap-1 text-green-600 mt-2">
                <i data-lucide="trending-up" class="w-4 h-4"></i>
                <p class="text-sm"><?php echo $isMedico ? '+11% vs $52,000' : '+14% vs $2.1M'; ?></p>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
            <h3 class="text-sm font-medium text-gray-600 mb-2">Satisfacción</h3>
            <p class="text-3xl font-bold text-purple-600">4.5/5</p>
            <div class="flex items-center gap-1 text-green-600 mt-2">
                <i data-lucide="trending-up" class="w-4 h-4"></i>
                <p class="text-sm">+0.2 vs 4.3</p>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white p-6">
            <h3 class="text-sm font-medium text-gray-600 mb-2">No-shows</h3>
            <p class="text-3xl font-bold text-orange-600">22%</p>
            <div class="flex items-center gap-1 text-green-600 mt-2">
                <i data-lucide="trending-down" class="w-4 h-4"></i>
                <p class="text-sm">-3% vs 25%</p>
            </div>
        </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Ocupación Mensual</h3></div>
            <div class="p-6 h-[300px]">
                <canvas id="occupancyChart"></canvas>
            </div>
        </div>

        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Ingresos por Mes</h3></div>
            <div class="p-6 h-[300px]">
                <canvas id="incomeChart"></canvas>
            </div>
        </div>

        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg"><?php echo $isMedico ? 'Servicios Más Solicitados' : 'Distribución por Especialidad'; ?></h3></div>
            <div class="p-6 h-[300px] flex justify-center">
                <canvas id="specialtyChart"></canvas>
            </div>
        </div>

        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Comparativo Trimestral</h3></div>
            <div class="p-6 h-[300px]">
                <canvas id="quarterlyChart"></canvas>
            </div>
        </div>
    </div>

    <!-- Predefined Reports -->
    <div class="rounded-xl border bg-card shadow bg-white">
        <div class="p-6 border-b"><h3 class="font-semibold text-lg">Reportes Predefinidos</h3></div>
        <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <?php
                $reports = [
                    ['name' => 'Ocupación Mensual', 'description' => 'Análisis de ocupación por día', 'show' => true],
                    ['name' => 'Desempeño Clínico', 'description' => 'Evaluación de productividad', 'show' => true],
                    ['name' => 'Ingresos Históricos', 'description' => 'Desglose financiero', 'show' => true],
                    ['name' => 'Satisfacción de Pacientes', 'description' => 'Encuestas y reseñas', 'show' => true],
                    ['name' => 'Análisis de No-Shows', 'description' => 'Tendencias de cancelaciones', 'show' => true],
                    ['name' => 'Morosidad de Inquilinos', 'description' => 'Estado de pagos de rentas', 'show' => !$isMedico],
                ];
                foreach ($reports as $r):
                    if($r['show']):
                ?>
                <div class="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow bg-gray-50">
                    <h4 class="font-medium mb-1"><?php echo $r['name']; ?></h4>
                    <p class="text-sm text-gray-600 mb-3"><?php echo $r['description']; ?></p>
                    <button class="w-full inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-white hover:bg-slate-100 h-9 px-4">
                        <i data-lucide="download" class="w-4 h-4 mr-2"></i> Exportar
                    </button>
                </div>
                <?php 
                    endif;
                endforeach; 
                ?>
            </div>
        </div>
    </div>

    <!-- Detailed Table -->
    <div class="rounded-xl border bg-card shadow bg-white">
        <div class="p-6 border-b"><h3 class="font-semibold text-lg">Datos Detallados</h3></div>
        <div class="p-0">
            <div class="overflow-x-auto">
                <table class="w-full text-sm">
                    <thead class="bg-gray-50 border-b">
                        <tr>
                            <th class="px-6 py-4 text-left font-medium text-gray-700">Fecha</th>
                            <th class="px-6 py-4 text-left font-medium text-gray-700">Concepto</th>
                            <th class="px-6 py-4 text-right font-medium text-gray-700">Citas</th>
                            <th class="px-6 py-4 text-right font-medium text-gray-700">Ingresos</th>
                            <th class="px-6 py-4 text-right font-medium text-gray-700">Ocupación</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                        <?php
                        $detalles = [
                            ['date' => '18 Mar 2026', 'concept' => 'Consultas Médicas', 'appointments' => 24, 'income' => 20400, 'occupancy' => '85%'],
                            ['date' => '17 Mar 2026', 'concept' => 'Consultas Médicas', 'appointments' => 28, 'income' => 23800, 'occupancy' => '92%'],
                            ['date' => '16 Mar 2026', 'concept' => 'Consultas Médicas', 'appointments' => 20, 'income' => 17000, 'occupancy' => '78%'],
                        ];
                        foreach($detalles as $d):
                        ?>
                        <tr class="hover:bg-gray-50">
                            <td class="px-6 py-4"><?php echo $d['date']; ?></td>
                            <td class="px-6 py-4"><?php echo $d['concept']; ?></td>
                            <td class="px-6 py-4 text-right"><?php echo $d['appointments']; ?></td>
                            <td class="px-6 py-4 text-right">$<?php echo number_format($d['income']); ?></td>
                            <td class="px-6 py-4 text-right"><?php echo $d['occupancy']; ?></td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        const isMedico = <?php echo $isMedico ? 'true' : 'false'; ?>;
        
        // Data From PHP
        const occupancyData = <?php echo json_encode($occupancyData); ?>;
        const incomeData = <?php echo json_encode($incomeData); ?>;
        const specialtyData = <?php echo json_encode($specialtyData); ?>;
        const quarterlyData = <?php echo json_encode($quarterlyData); ?>;

        const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

        // 1. Occupancy Chart (Line)
        new Chart(document.getElementById('occupancyChart'), {
            type: 'line',
            data: {
                labels: occupancyData.map(d => d.day),
                datasets: [{
                    label: 'Ocupación %',
                    data: occupancyData.map(d => d.value),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }
        });

        // 2. Income Chart (Bar)
        new Chart(document.getElementById('incomeChart'), {
            type: 'bar',
            data: {
                labels: incomeData.map(d => d.month),
                datasets: [{
                    label: 'Ingresos',
                    data: incomeData.map(d => d.income),
                    backgroundColor: '#10b981',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let value = context.raw;
                                return isMedico ? '$' + value.toLocaleString() : '$' + (value / 1000000).toFixed(1) + 'M';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        ticks: {
                            callback: function(value) {
                                return isMedico ? '$' + value.toLocaleString() : '$' + (value / 1000000).toFixed(1) + 'M';
                            }
                        }
                    }
                }
            }
        });

        // 3. Specialty Chart (Pie)
        new Chart(document.getElementById('specialtyChart'), {
            type: 'doughnut',
            data: {
                labels: specialtyData.map(d => d.name),
                datasets: [{
                    data: specialtyData.map(d => d.value),
                    backgroundColor: colors,
                    borderWidth: 0
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right' }
                }
            }
        });

        // 4. Quarterly Chart (Bar)
        new Chart(document.getElementById('quarterlyChart'), {
            type: 'bar',
            data: {
                labels: quarterlyData.map(d => d.quarter),
                datasets: [{
                    label: 'Ingresos',
                    data: quarterlyData.map(d => d.value),
                    backgroundColor: '#8b5cf6',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let value = context.raw;
                                return isMedico ? '$' + value.toLocaleString() : '$' + (value / 1000000).toFixed(1) + 'M';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        ticks: {
                            callback: function(value) {
                                return isMedico ? '$' + value.toLocaleString() : '$' + (value / 1000000).toFixed(1) + 'M';
                            }
                        }
                    }
                }
            }
        });
    });
</script>

<?php include 'layout/footer.php'; ?>

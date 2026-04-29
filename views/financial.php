<?php
// views/financial.php
include 'layout/header.php';

// Verificación de rol (solo admin, contabilidad, etc.)
$userRole = $_SESSION['user_role'] ?? 'admin';
if (!in_array($userRole, ['admin', 'recepcionista'])) {
    // Redirigir o mostrar mensaje de acceso denegado
    // echo "Acceso Denegado"; exit;
}
?>

<style>
    .tab-content { display: none; }
    .tab-content.active { display: block; }
</style>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <!-- Header with Filters -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">Gestión Financiera</h1>
            <p class="text-gray-500 mt-1">Control unificado de ingresos y egresos</p>
        </div>
    </div>

    <!-- Filters -->
    <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
        <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label class="text-sm font-medium text-gray-700 mb-2 block">Tipo</label>
                    <select class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                        <option value="medical">Consultas Médicas</option>
                        <option value="rental">Rentas de Locales</option>
                        <option value="both" selected>Ambos</option>
                    </select>
                </div>
                <div>
                    <label class="text-sm font-medium text-gray-700 mb-2 block">Período</label>
                    <select class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                        <option value="today">Hoy</option>
                        <option value="week" selected>Semana</option>
                        <option value="month">Mes</option>
                        <option value="custom">Personalizado</option>
                    </select>
                </div>
                <div>
                    <label class="text-sm font-medium text-gray-700 mb-2 block">Vista</label>
                    <select id="viewModeSelect" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" onchange="toggleCharts()">
                        <option value="summary">Resumen</option>
                        <option value="detailed">Detallado</option>
                        <option value="charts" selected>Gráficas</option>
                    </select>
                </div>
            </div>
        </div>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 pb-3"><h3 class="text-sm font-medium text-gray-600">Ingresos Totales</h3></div>
            <div class="p-6 pt-0">
                <p class="text-3xl font-bold text-green-600">$82,000</p>
                <div class="flex items-center gap-1 text-green-600 mt-1 font-medium">
                    <i data-lucide="trending-up" class="w-4 h-4"></i>
                    <p class="text-sm">+12% vs período anterior</p>
                </div>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 pb-3"><h3 class="text-sm font-medium text-gray-600">Egresos</h3></div>
            <div class="p-6 pt-0">
                <p class="text-3xl font-bold text-red-600">$21,000</p>
                <div class="flex items-center gap-1 text-green-600 mt-1 font-medium">
                    <i data-lucide="trending-down" class="w-4 h-4"></i>
                    <p class="text-sm">-5% vs período anterior</p>
                </div>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 pb-3"><h3 class="text-sm font-medium text-gray-600">Utilidad</h3></div>
            <div class="p-6 pt-0">
                <p class="text-3xl font-bold text-blue-600">$61,000</p>
                <div class="flex items-center gap-1 text-green-600 mt-1 font-medium">
                    <i data-lucide="trending-up" class="w-4 h-4"></i>
                    <p class="text-sm">+18% vs período anterior</p>
                </div>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 pb-3"><h3 class="text-sm font-medium text-gray-600">Cuentas por Cobrar</h3></div>
            <div class="p-6 pt-0">
                <p class="text-3xl font-bold text-orange-600">$15,500</p>
                <p class="text-sm text-gray-600 mt-1 font-medium">8 facturas pendientes</p>
            </div>
        </div>
    </div>

    <!-- Charts -->
    <div id="chartsContainer" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Ingresos vs Egresos (7 días)</h3></div>
            <div class="p-6">
                <canvas id="barChart" height="250"></canvas>
            </div>
        </div>

        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Tendencia de Ingresos</h3></div>
            <div class="p-6">
                <canvas id="lineChart" height="250"></canvas>
            </div>
        </div>
    </div>

    <!-- Tabs -->
    <div class="w-full">
        <div class="flex overflow-x-auto border-b border-gray-200 hide-scrollbar gap-2 mb-6">
            <button onclick="switchTab('facturacion')" id="btn-facturacion" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-blue-600 text-blue-600">Facturación</button>
            <button onclick="switchTab('pagos')" id="btn-pagos" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Pagos</button>
            <button onclick="switchTab('conciliacion')" id="btn-conciliacion" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Conciliación</button>
            <button onclick="switchTab('reportes')" id="btn-reportes" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Reportes</button>
            <button onclick="switchTab('rentas')" id="btn-rentas" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Rentas</button>
        </div>

        <!-- Tab: Facturación -->
        <div id="tab-facturacion" class="tab-content active">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b flex justify-between items-center">
                    <h3 class="font-semibold text-lg">Facturas</h3>
                    <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-4">
                        <i data-lucide="file-text" class="w-4 h-4 mr-2"></i> Nueva Factura
                    </button>
                </div>
                <div class="p-0 overflow-x-auto">
                    <table class="w-full text-sm text-left">
                        <thead class="bg-gray-50 text-gray-500 font-medium border-b">
                            <tr>
                                <th class="px-6 py-3">Folio</th>
                                <th class="px-6 py-3">Cliente</th>
                                <th class="px-6 py-3">Concepto</th>
                                <th class="px-6 py-3">Monto</th>
                                <th class="px-6 py-3">Fecha</th>
                                <th class="px-6 py-3">Estado</th>
                                <th class="px-6 py-3">Acciones</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
                            <?php
                            $facturas = [
                                ['folio' => 'F-001', 'client' => 'Juan Pérez', 'concept' => 'Consulta General', 'amount' => 850, 'date' => '18 Mar 2026', 'status' => 'paid'],
                                ['folio' => 'F-002', 'client' => 'María García', 'concept' => 'Estudios de Lab', 'amount' => 1200, 'date' => '18 Mar 2026', 'status' => 'pending'],
                                ['folio' => 'F-003', 'client' => 'Carlos López', 'concept' => 'Consulta Especializada', 'amount' => 1500, 'date' => '17 Mar 2026', 'status' => 'paid'],
                                ['folio' => 'F-004', 'client' => 'Ana Martínez', 'concept' => 'Consulta General', 'amount' => 850, 'date' => '17 Mar 2026', 'status' => 'overdue'],
                            ];
                            foreach($facturas as $f):
                            ?>
                            <tr class="hover:bg-gray-50">
                                <td class="px-6 py-4 font-medium"><?php echo $f['folio']; ?></td>
                                <td class="px-6 py-4"><?php echo $f['client']; ?></td>
                                <td class="px-6 py-4"><?php echo $f['concept']; ?></td>
                                <td class="px-6 py-4">$<?php echo $f['amount']; ?></td>
                                <td class="px-6 py-4"><?php echo $f['date']; ?></td>
                                <td class="px-6 py-4">
                                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                                        <?php echo $f['status'] === 'paid' ? 'bg-green-50 text-green-700 border-green-200' : 
                                                 ($f['status'] === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 'bg-red-50 text-red-700 border-red-200'); ?>">
                                        <?php echo $f['status'] === 'paid' ? 'Pagado' : ($f['status'] === 'pending' ? 'Pendiente' : 'Vencido'); ?>
                                    </span>
                                </td>
                                <td class="px-6 py-4">
                                    <div class="flex gap-2">
                                        <button class="text-blue-600 hover:underline text-xs font-medium">Ver</button>
                                        <?php if($f['status'] !== 'paid'): ?>
                                            <button class="text-green-600 hover:underline text-xs font-medium">Cobrar</button>
                                        <?php endif; ?>
                                    </div>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Tab: Pagos -->
        <div id="tab-pagos" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b flex justify-between items-center">
                    <h3 class="font-semibold text-lg">Procesar Pagos</h3>
                    <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-4">
                        <i data-lucide="credit-card" class="w-4 h-4 mr-2"></i> Nuevo Pago
                    </button>
                </div>
                <div class="p-6">
                    <div class="space-y-4">
                        <?php
                        $pagos = [
                            ['id' => 1, 'client' => 'Laura Fernández', 'amount' => 850],
                            ['id' => 2, 'client' => 'Miguel Torres', 'amount' => 1200]
                        ];
                        foreach($pagos as $p):
                        ?>
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <div>
                                <p class="font-medium"><?php echo $p['client']; ?></p>
                                <p class="text-sm text-gray-600">Pendiente de pago</p>
                            </div>
                            <div class="flex items-center gap-4">
                                <p class="font-semibold text-xl text-gray-900">$<?php echo $p['amount']; ?></p>
                                <button class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 h-9 px-4">
                                    Procesar
                                </button>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tab: Rentas -->
        <div id="tab-rentas" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b">
                    <h3 class="font-semibold text-lg">Gestión de Rentas de Locales</h3>
                </div>
                <div class="p-0 overflow-x-auto">
                    <table class="w-full text-sm text-left">
                        <thead class="bg-gray-50 text-gray-500 font-medium border-b">
                            <tr>
                                <th class="px-6 py-3">Local</th>
                                <th class="px-6 py-3">Inquilino</th>
                                <th class="px-6 py-3">Renta Mensual</th>
                                <th class="px-6 py-3">Estado</th>
                                <th class="px-6 py-3">Próximo Vencimiento</th>
                                <th class="px-6 py-3">Acciones</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
                            <?php
                            $rentas = [
                                ['local' => '101', 'tenant' => 'Consultorio Dental', 'rent' => 12000, 'status' => 'paid', 'due' => '1 Abr 2026'],
                                ['local' => '105', 'tenant' => 'Laboratorio Clínico', 'rent' => 15000, 'status' => 'overdue', 'due' => '1 Mar 2026'],
                                ['local' => '203', 'tenant' => 'Fisioterapia', 'rent' => 10000, 'status' => 'paid', 'due' => '1 Abr 2026'],
                            ];
                            foreach($rentas as $r):
                            ?>
                            <tr class="hover:bg-gray-50">
                                <td class="px-6 py-4 font-medium">Local <?php echo $r['local']; ?></td>
                                <td class="px-6 py-4"><?php echo $r['tenant']; ?></td>
                                <td class="px-6 py-4">$<?php echo $r['rent']; ?></td>
                                <td class="px-6 py-4">
                                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                                        <?php echo $r['status'] === 'paid' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'; ?>">
                                        <?php echo $r['status'] === 'paid' ? 'Al día' : 'Mora'; ?>
                                    </span>
                                </td>
                                <td class="px-6 py-4"><?php echo $r['due']; ?></td>
                                <td class="px-6 py-4">
                                    <a href="tenants.php" class="text-blue-600 hover:underline text-xs font-medium">Gestionar</a>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Tab: Reportes -->
        <div id="tab-reportes" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white max-w-md">
                <div class="p-6 border-b">
                    <h3 class="font-semibold text-lg">Exportar Reportes</h3>
                </div>
                <div class="p-6 space-y-3">
                    <button class="inline-flex items-center justify-between rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 w-full">
                        <span>Reporte de Ingresos Mensuales</span>
                        <i data-lucide="download" class="w-4 h-4 text-gray-500"></i>
                    </button>
                    <button class="inline-flex items-center justify-between rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 w-full">
                        <span>Estado de Resultados</span>
                        <i data-lucide="download" class="w-4 h-4 text-gray-500"></i>
                    </button>
                    <button class="inline-flex items-center justify-between rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 w-full">
                        <span>Cuentas por Cobrar</span>
                        <i data-lucide="download" class="w-4 h-4 text-gray-500"></i>
                    </button>
                    <button class="inline-flex items-center justify-between rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 w-full">
                        <span>Conciliación Bancaria</span>
                        <i data-lucide="download" class="w-4 h-4 text-gray-500"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Tab: Conciliación (Placeholder) -->
        <div id="tab-conciliacion" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white p-6 text-center text-gray-500">
                Módulo de conciliación bancaria en construcción.
            </div>
        </div>

    </div>
</div>

<!-- Chart.js para las gráficas -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<script>
    // Tab Logic
    function switchTab(tabId) {
        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        document.getElementById('tab-' + tabId).classList.add('active');
        
        const tabs = ['facturacion', 'pagos', 'conciliacion', 'reportes', 'rentas'];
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

    // Hide/Show charts based on select
    function toggleCharts() {
        const select = document.getElementById('viewModeSelect');
        const charts = document.getElementById('chartsContainer');
        if(select.value === 'charts') {
            charts.style.display = 'grid';
        } else {
            charts.style.display = 'none';
        }
    }

    // Initialize Charts
    document.addEventListener('DOMContentLoaded', () => {
        const data = [
            { day: 'Lun', ingresos: 12000, egresos: 3000 },
            { day: 'Mar', ingresos: 15000, egresos: 4000 },
            { day: 'Mié', ingresos: 10000, egresos: 2500 },
            { day: 'Jue', ingresos: 18000, egresos: 5000 },
            { day: 'Vie', ingresos: 14000, egresos: 3500 },
            { day: 'Sáb', ingresos: 8000, egresos: 2000 },
            { day: 'Dom', ingresos: 5000, egresos: 1000 },
        ];

        const labels = data.map(d => d.day);
        const ingresos = data.map(d => d.ingresos);
        const egresos = data.map(d => d.egresos);

        // Bar Chart
        new Chart(document.getElementById('barChart'), {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Ingresos', data: ingresos, backgroundColor: '#10b981' },
                    { label: 'Egresos', data: egresos, backgroundColor: '#ef4444' }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });

        // Line Chart
        new Chart(document.getElementById('lineChart'), {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Ingresos', data: ingresos, borderColor: '#3b82f6', tension: 0.4, fill: false }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    });
</script>

<?php include 'layout/footer.php'; ?>

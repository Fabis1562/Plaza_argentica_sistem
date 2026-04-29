<?php
// views/maintenance.php
include 'layout/header.php';
?>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <div>
        <h1 class="text-3xl font-bold text-gray-900">Mantenimiento y Operaciones</h1>
        <p class="text-gray-500 mt-1">Control de equipos, inventario y RPBI</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Equipment Column -->
        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-4 border-b"><h3 class="font-semibold text-sm">Equipos e Instalaciones</h3></div>
            <div class="p-4 space-y-3">
                <?php
                $equipos = [
                    ['name' => 'Aire Acondicionado Piso 1', 'status' => 'ok', 'lastCheck' => '10 Mar 2026'],
                    ['name' => 'Elevador Principal', 'status' => 'warning', 'lastCheck' => '5 Mar 2026'],
                    ['name' => 'Sistema Eléctrico', 'status' => 'ok', 'lastCheck' => '15 Mar 2026'],
                    ['name' => 'Planta de Emergencia', 'status' => 'ok', 'lastCheck' => '12 Mar 2026'],
                    ['name' => 'Sistema de Agua', 'status' => 'fault', 'lastCheck' => '1 Mar 2026'],
                ];
                foreach ($equipos as $eq):
                ?>
                <button class="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-200">
                    <div class="flex items-start gap-3">
                        <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0
                            <?php echo $eq['status'] === 'ok' ? 'bg-green-100' : ($eq['status'] === 'warning' ? 'bg-yellow-100' : 'bg-red-100'); ?>">
                            <?php if($eq['status'] === 'ok'): ?>
                                <i data-lucide="check-circle" class="w-4 h-4 text-green-600"></i>
                            <?php elseif($eq['status'] === 'warning'): ?>
                                <i data-lucide="alert-triangle" class="w-4 h-4 text-yellow-600"></i>
                            <?php else: ?>
                                <i data-lucide="alert-triangle" class="w-4 h-4 text-red-600"></i>
                            <?php endif; ?>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-sm"><?php echo $eq['name']; ?></p>
                            <p class="text-xs text-gray-500">Última revisión: <?php echo $eq['lastCheck']; ?></p>
                        </div>
                    </div>
                </button>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Maintenance Tasks Column -->
        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-4 border-b flex justify-between items-center">
                <h3 class="font-semibold text-sm">Mantenimientos Programados</h3>
                <button class="inline-flex items-center justify-center rounded-md text-xs font-medium border border-input bg-background hover:bg-slate-100 h-8 px-3">Nuevo</button>
            </div>
            <div class="p-4 space-y-3">
                <?php
                $tareas = [
                    ['equipment' => 'Elevador Principal', 'date' => '20 Mar 2026', 'technician' => 'Juan Técnico', 'type' => 'Preventivo'],
                    ['equipment' => 'Aire Acondicionado', 'date' => '22 Mar 2026', 'technician' => 'Carlos Servicio', 'type' => 'Preventivo'],
                    ['equipment' => 'Sistema de Agua', 'date' => '18 Mar 2026', 'technician' => 'Roberto Plomería', 'type' => 'Correctivo'],
                ];
                foreach ($tareas as $t):
                ?>
                <div class="p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div class="flex items-start justify-between mb-2">
                        <div>
                            <p class="font-medium text-sm"><?php echo $t['equipment']; ?></p>
                            <p class="text-xs text-gray-600"><?php echo $t['technician']; ?></p>
                        </div>
                        <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                            <?php echo $t['type'] === 'Preventivo' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-orange-50 text-orange-700 border-orange-200'; ?>">
                            <?php echo $t['type']; ?>
                        </span>
                    </div>
                    <div class="flex items-center gap-2 text-xs text-gray-500">
                        <i data-lucide="wrench" class="w-3 h-3"></i> <?php echo $t['date']; ?>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Inventory & RPBI Column -->
        <div class="rounded-xl border bg-card shadow bg-white">
            <div class="p-4 border-b"><h3 class="font-semibold text-sm">Inventario y RPBI</h3></div>
            <div class="p-4 space-y-4">
                <div>
                    <p class="text-xs font-medium text-gray-600 mb-2">Inventario Crítico</p>
                    <div class="space-y-2">
                        <?php
                        $inventario = [
                            ['item' => 'Guantes de látex', 'stock' => 150, 'min' => 200, 'status' => 'low'],
                            ['item' => 'Mascarillas N95', 'stock' => 450, 'min' => 300, 'status' => 'ok'],
                            ['item' => 'Alcohol en gel', 'stock' => 80, 'min' => 100, 'status' => 'low'],
                        ];
                        foreach($inventario as $inv):
                        ?>
                        <div class="flex items-center justify-between text-sm">
                            <div>
                                <p class="font-medium"><?php echo $inv['item']; ?></p>
                                <p class="text-xs text-gray-500">Stock: <?php echo $inv['stock']; ?></p>
                            </div>
                            <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold 
                                <?php echo $inv['status'] === 'ok' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'; ?>">
                                <?php echo $inv['status'] === 'ok' ? 'Normal' : 'Bajo'; ?>
                            </span>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>

                <div class="pt-4 border-t">
                    <p class="text-xs font-medium text-gray-600 mb-2">Control RPBI</p>
                    <div class="space-y-2">
                        <div class="p-3 bg-red-50 rounded-lg border border-red-200">
                            <div class="flex items-center gap-2 mb-1">
                                <i data-lucide="trash-2" class="w-4 h-4 text-red-600"></i>
                                <p class="font-medium text-sm text-red-900">Contenedor Piso 1</p>
                            </div>
                            <p class="text-xs text-red-700">Capacidad: 85% - Programar retiro</p>
                        </div>
                        <div class="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                            <div class="flex items-center gap-2 mb-1">
                                <i data-lucide="trash-2" class="w-4 h-4 text-yellow-600"></i>
                                <p class="font-medium text-sm text-yellow-900">Contenedor Piso 2</p>
                            </div>
                            <p class="text-xs text-yellow-700">Capacidad: 60%</p>
                        </div>
                        <div class="text-xs text-gray-600 mt-2">
                            <p>Último retiro: 10 Mar 2026</p>
                            <p>Próximo retiro: 25 Mar 2026</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Recent Maintenance History -->
    <div class="rounded-xl border bg-card shadow bg-white">
        <div class="p-6 border-b"><h3 class="font-semibold text-lg">Historial de Mantenimientos</h3></div>
        <div class="p-6">
            <div class="space-y-3">
                <?php
                $historial = [
                    ['date' => '15 Mar 2026', 'equipment' => 'Sistema Eléctrico', 'type' => 'Preventivo', 'technician' => 'Miguel Electricista'],
                    ['date' => '12 Mar 2026', 'equipment' => 'Planta de Emergencia', 'type' => 'Preventivo', 'technician' => 'Jorge Mecánico'],
                    ['date' => '10 Mar 2026', 'equipment' => 'Aire Acondicionado', 'type' => 'Correctivo', 'technician' => 'Carlos Servicio'],
                ];
                foreach($historial as $h):
                ?>
                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div class="flex items-center gap-4">
                        <div class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                            <i data-lucide="check-circle" class="w-5 h-5 text-green-600"></i>
                        </div>
                        <div>
                            <p class="font-medium text-sm"><?php echo $h['equipment']; ?></p>
                            <p class="text-xs text-gray-600"><?php echo $h['technician']; ?> • <?php echo $h['type']; ?></p>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="text-sm text-gray-600 mb-1"><?php echo $h['date']; ?></p>
                        <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-green-50 text-green-700 border-green-200">
                            Completado
                        </span>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>
</div>

<?php include 'layout/footer.php'; ?>

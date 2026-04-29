<?php
// views/layout/sidebar.php

$userRole = $_SESSION['user_role'] ?? 'admin';
$userName = $_SESSION['user_name'] ?? 'Administrador';
$userInitials = strtoupper(substr($userName, 0, 1));
$currentPath = basename($_SERVER['PHP_SELF']);

$navItems = [
    ['name' => 'Dashboard', 'path' => 'dashboard.php', 'icon' => 'layout-dashboard', 'roles' => ['paciente', 'medico', 'recepcionista', 'admin']],
    ['name' => 'Citas', 'path' => 'appointments.php', 'icon' => 'calendar', 'roles' => ['paciente', 'medico', 'recepcionista', 'admin']],
    ['name' => 'Pacientes', 'path' => 'patients.php', 'icon' => 'users', 'roles' => ['medico', 'recepcionista', 'admin']],
    ['name' => 'Consulta', 'path' => 'consultation.php', 'icon' => 'stethoscope', 'roles' => ['medico', 'admin']],
    ['name' => 'Recetas', 'path' => 'prescriptions.php', 'icon' => 'file-text', 'roles' => ['medico', 'paciente', 'admin']],
    ['name' => 'Finanzas', 'path' => 'financial.php', 'icon' => 'dollar-sign', 'roles' => ['recepcionista', 'admin']],
    ['name' => 'Inquilinos', 'path' => 'tenants.php', 'icon' => 'building', 'roles' => ['admin']],
    ['name' => 'RRHH', 'path' => 'hr.php', 'icon' => 'user-cog', 'roles' => ['admin']],
    ['name' => 'Mantenimiento', 'path' => 'maintenance.php', 'icon' => 'wrench', 'roles' => ['admin']],
    ['name' => 'Seguridad', 'path' => 'security.php', 'icon' => 'shield', 'roles' => ['admin']],
    ['name' => 'Comunicación', 'path' => 'communication.php', 'icon' => 'megaphone', 'roles' => ['admin']],
    ['name' => 'Reportes', 'path' => 'reports.php', 'icon' => 'bar-chart-3', 'roles' => ['medico', 'admin']],
    ['name' => 'Administración', 'path' => 'admin.php', 'icon' => 'settings', 'roles' => ['admin']],
    ['name' => 'Ayuda', 'path' => 'help.php', 'icon' => 'help-circle', 'roles' => ['paciente', 'medico', 'recepcionista', 'admin']],
];
?>
<aside class="w-64 bg-white border-r border-gray-200 flex flex-col print:hidden">
    <div class="p-6 border-b border-gray-200">
        <h1 class="font-bold text-xl text-blue-600">Torre Argentica </h1>
        <p class="text-xs text-gray-500 mt-1">Sistema de Gestión Integral v2.0</p>
    </div>

    <div class="p-4 border-b border-gray-200">
        <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <span class="font-semibold text-blue-600"><?php echo htmlspecialchars($userInitials); ?></span>
            </div>
            <div class="flex-1 min-w-0">
                <p class="font-medium text-sm truncate"><?php echo htmlspecialchars($userName); ?></p>
                <p class="text-xs text-gray-500 capitalize"><?php echo htmlspecialchars($userRole); ?></p>
            </div>
        </div>
    </div>

    <nav class="flex-1 overflow-y-auto p-3">
        <?php foreach ($navItems as $item): ?>
            <?php if (in_array($userRole, $item['roles'])): ?>
                <?php 
                    $isActive = ($currentPath === $item['path']);
                    $activeClass = $isActive 
                        ? "bg-blue-600 text-white font-semibold shadow-sm" 
                        : "text-gray-700 bg-white hover:bg-blue-50 hover:text-blue-700 border border-transparent hover:border-blue-100 shadow-sm";
                ?>
                <a href="<?php echo htmlspecialchars($item['path']); ?>" class="flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all <?php echo $activeClass; ?>">
                    <i data-lucide="<?php echo htmlspecialchars($item['icon']); ?>" class="w-6 h-6"></i>
                    <span class="text-base font-medium"><?php echo htmlspecialchars($item['name']); ?></span>
                </a>
            <?php endif; ?>
        <?php endforeach; ?>
    </nav>

    <div class="p-3 border-t border-gray-200">
        <a href="login.php?logout=true" class="flex items-center gap-4 px-4 py-3 rounded-xl w-full text-red-600 hover:bg-red-50 hover:text-red-700 transition-all font-medium border border-transparent hover:border-red-100 shadow-sm">
            <i data-lucide="log-out" class="w-6 h-6"></i>
            <span class="text-base">Cerrar Sesión</span>
        </a>
    </div>
</aside>

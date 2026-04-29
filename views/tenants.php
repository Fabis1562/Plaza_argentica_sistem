<?php
// views/tenants.php
include 'layout/header.php';

// Mock data
$premisesData = [
    ['id' => 101, 'floor' => 1, 'tenant' => 'Consultorio Dental Dr. Gómez', 'specialty' => 'Odontología', 'rent' => 12000, 'status' => 'paid', 'phone' => '555-0201'],
    ['id' => 105, 'floor' => 1, 'tenant' => 'Laboratorio Clínico', 'specialty' => 'Análisis Clínicos', 'rent' => 15000, 'status' => 'late30', 'phone' => '555-0205'],
    ['id' => 203, 'floor' => 2, 'tenant' => 'Fisioterapia y Rehabilitación', 'specialty' => 'Fisioterapia', 'rent' => 10000, 'phone' => '555-0203', 'status' => 'paid'],
    ['id' => 205, 'floor' => 2, 'tenant' => 'Consultorio Psicología', 'specialty' => 'Psicología', 'rent' => 9000, 'status' => 'late15', 'phone' => '555-0206'],
    ['id' => 301, 'floor' => 3, 'tenant' => 'Nutrición Integral', 'specialty' => 'Nutrición', 'rent' => 8500, 'status' => 'paid', 'phone' => '555-0301'],
    ['id' => 302, 'floor' => 3, 'tenant' => '', 'specialty' => '', 'rent' => 8500, 'status' => 'available', 'phone' => ''],
    ['id' => 303, 'floor' => 3, 'tenant' => 'Medicina General', 'specialty' => 'Medicina General', 'rent' => 11000, 'status' => 'paid', 'phone' => '555-0303'],
    ['id' => 304, 'floor' => 3, 'tenant' => '', 'specialty' => '', 'rent' => 8500, 'status' => 'maintenance', 'phone' => ''],
];

// Serialize for JS
$jsonData = json_encode($premisesData);
?>

<style>
    .tab-content { display: none; }
    .tab-content.active { display: block; }
    .view-mode { display: none; }
    .view-mode.active { display: block; }
</style>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">Gestión de Inquilinos y Locales</h1>
            <p class="text-gray-500 mt-1">Administración de la Torre médica</p>
        </div>
        <div class="flex gap-2">
            <button onclick="setView('map')" id="btn-view-map" class="inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 bg-slate-900 text-white shadow hover:bg-slate-800">
                Vista Mapa
            </button>
            <button onclick="setView('list')" id="btn-view-list" class="inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 border border-input bg-background hover:bg-slate-100 text-slate-900">
                Vista Lista
            </button>
        </div>
    </div>

    <!-- MAP VIEW -->
    <div id="view-map" class="view-mode active grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Plano de la Torre</h3></div>
                <div class="p-6">
                    <div id="map-container" class="space-y-6">
                        <!-- Populated by JS -->
                    </div>

                    <!-- Legend -->
                    <div class="grid grid-cols-3 md:grid-cols-6 gap-2 mt-6 pt-6 border-t">
                        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-green-500"></div><span class="text-xs">Disponible</span></div>
                        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-blue-500"></div><span class="text-xs">Al día</span></div>
                        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-yellow-500"></div><span class="text-xs">Mora 1-15</span></div>
                        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-orange-500"></div><span class="text-xs">Mora 16-30</span></div>
                        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-red-500"></div><span class="text-xs">Mora +30</span></div>
                        <div class="flex items-center gap-2"><div class="w-3 h-3 rounded bg-gray-500"></div><span class="text-xs">Mantenimiento</span></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Detail Panel -->
        <div>
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white" id="detail-panel">
                <!-- Detail content handled by JS -->
                <div class="p-6 text-center py-12">
                    <i data-lucide="building-2" class="w-16 h-16 text-gray-300 mx-auto mb-4"></i>
                    <p class="text-gray-500">Selecciona un local para ver detalles</p>
                </div>
            </div>
        </div>
    </div>

    <!-- LIST VIEW -->
    <div id="view-list" class="view-mode">
        <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
            <div class="p-6 border-b"><h3 class="font-semibold text-lg">Lista de Inquilinos</h3></div>
            <div class="p-6">
                <div id="list-container" class="space-y-3">
                    <!-- Populated by JS -->
                </div>
            </div>
        </div>
    </div>
</div>

<script>
    const premisesData = <?php echo $jsonData; ?>;
    
    const statusColors = {
        'available': 'bg-green-500 text-white',
        'paid': 'bg-blue-500 text-white',
        'late15': 'bg-yellow-500 text-white',
        'late30': 'bg-orange-500 text-white',
        'late45': 'bg-red-500 text-white',
        'maintenance': 'bg-gray-500 text-white'
    };

    const badgeColors = {
        'available': 'bg-green-50 text-green-700',
        'paid': 'bg-blue-50 text-blue-700',
        'late15': 'bg-yellow-50 text-yellow-700',
        'late30': 'bg-orange-50 text-orange-700',
        'late45': 'bg-red-50 text-red-700',
        'maintenance': 'bg-gray-50 text-gray-700'
    };

    const statusLabels = {
        'available': 'Disponible',
        'paid': 'Al día',
        'late15': 'Mora 1-15 días',
        'late30': 'Mora 16-30 días',
        'late45': 'Mora +30 días',
        'maintenance': 'Mantenimiento'
    };

    function setView(mode) {
        document.querySelectorAll('.view-mode').forEach(el => el.classList.remove('active'));
        document.getElementById('view-' + mode).classList.add('active');
        
        const btnMap = document.getElementById('btn-view-map');
        const btnList = document.getElementById('btn-view-list');
        
        if (mode === 'map') {
            btnMap.className = "inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 bg-slate-900 text-white shadow hover:bg-slate-800";
            btnList.className = "inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 border border-input bg-background hover:bg-slate-100 text-slate-900";
        } else {
            btnList.className = "inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 bg-slate-900 text-white shadow hover:bg-slate-800";
            btnMap.className = "inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 border border-input bg-background hover:bg-slate-100 text-slate-900";
        }
    }

    function renderMap() {
        const container = document.getElementById('map-container');
        container.innerHTML = '';
        
        [1, 2, 3].forEach(floor => {
            const floorData = premisesData.filter(p => p.floor === floor);
            if(floorData.length === 0) return;
            
            const floorDiv = document.createElement('div');
            let html = `<h3 class="font-semibold text-sm text-gray-700 mb-3">Piso ${floor}</h3><div class="grid grid-cols-2 md:grid-cols-4 gap-3">`;
            
            floorData.forEach(p => {
                const colorClass = statusColors[p.status];
                const label = p.tenant ? p.specialty : statusLabels[p.status];
                html += `
                    <button onclick="selectPremise(${p.id})" class="${colorClass} rounded-lg p-4 hover:opacity-90 transition-all hover:scale-105 text-left flex flex-col justify-center min-h-[100px]">
                        <div class="font-bold text-lg">Local ${p.id}</div>
                        <div class="text-xs mt-1 opacity-90 truncate w-full">${label}</div>
                    </button>
                `;
            });
            html += `</div>`;
            floorDiv.innerHTML = html;
            container.appendChild(floorDiv);
        });
    }

    function renderList() {
        const container = document.getElementById('list-container');
        container.innerHTML = '';
        
        const activeTenants = premisesData.filter(p => p.tenant);
        activeTenants.forEach(p => {
            const div = document.createElement('div');
            div.className = "flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow cursor-pointer";
            div.onclick = () => {
                selectPremise(p.id);
                setView('map'); // Switch to map view to see details
            };
            div.innerHTML = `
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <i data-lucide="building-2" class="w-6 h-6 text-blue-600"></i>
                    </div>
                    <div>
                        <p class="font-medium">Local ${p.id} - ${p.tenant}</p>
                        <p class="text-sm text-gray-600">${p.specialty}</p>
                        <p class="text-sm text-gray-500">${p.phone}</p>
                    </div>
                </div>
                <div class="text-right shrink-0">
                    <p class="font-semibold text-lg">$${p.rent}</p>
                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold mt-1 ${badgeColors[p.status]} border-current/20">
                        ${statusLabels[p.status]}
                    </span>
                </div>
            `;
            container.appendChild(div);
        });
    }

    function selectPremise(id) {
        const p = premisesData.find(x => x.id === id);
        const panel = document.getElementById('detail-panel');
        
        if(!p) return;
        
        let content = '';
        if(p.tenant) {
            content = `
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Local ${p.id}</h3></div>
                <div class="p-6">
                    <div class="flex overflow-x-auto border-b border-gray-200 hide-scrollbar gap-2 mb-4">
                        <button onclick="switchDetailTab('info')" id="dt-btn-info" class="dt-btn whitespace-nowrap py-2 px-4 text-sm font-medium border-b-2 border-blue-600 text-blue-600">Info</button>
                        <button onclick="switchDetailTab('pagos')" id="dt-btn-pagos" class="dt-btn whitespace-nowrap py-2 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Pagos</button>
                        <button onclick="switchDetailTab('contrato')" id="dt-btn-contrato" class="dt-btn whitespace-nowrap py-2 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Contrato</button>
                    </div>

                    <div id="dt-info" class="dt-content active space-y-4">
                        <div><p class="text-sm text-gray-600">Inquilino</p><p class="font-medium">${p.tenant}</p></div>
                        <div><p class="text-sm text-gray-600">Especialidad</p><p class="font-medium">${p.specialty}</p></div>
                        <div><p class="text-sm text-gray-600">Renta Mensual</p><p class="font-medium text-lg">$${p.rent}</p></div>
                        <div>
                            <p class="text-sm text-gray-600 mb-1">Estado</p>
                            <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeColors[p.status]} border-current/20">
                                ${statusLabels[p.status]}
                            </span>
                        </div>
                        <div class="space-y-2 pt-4 border-t">
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white h-9 px-4 w-full">
                                <i data-lucide="phone" class="w-4 h-4 mr-2"></i> ${p.phone}
                            </button>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-4 w-full">
                                <i data-lucide="mail" class="w-4 h-4 mr-2"></i> Enviar Mensaje
                            </button>
                            <a href="financial.php" class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-4 w-full text-blue-600">
                                <i data-lucide="dollar-sign" class="w-4 h-4 mr-2"></i> Registrar Pago
                            </a>
                        </div>
                    </div>

                    <div id="dt-pagos" class="dt-content space-y-2" style="display:none;">
                        <div class="p-3 bg-gray-50 rounded-lg">
                            <div class="flex justify-between items-center"><span class="text-sm font-medium">Mar 2026</span><span class="text-xs font-semibold px-2 py-0.5 rounded-full ${p.status==='paid'?'bg-green-100 text-green-700':'bg-red-100 text-red-700'}">${p.status==='paid'?'Pagado':'Pendiente'}</span></div>
                            <p class="text-sm text-gray-600 mt-1">$${p.rent}</p>
                        </div>
                        <div class="p-3 bg-gray-50 rounded-lg">
                            <div class="flex justify-between items-center"><span class="text-sm font-medium">Feb 2026</span><span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-700">Pagado</span></div>
                            <p class="text-sm text-gray-600 mt-1">$${p.rent}</p>
                        </div>
                    </div>

                    <div id="dt-contrato" class="dt-content space-y-3" style="display:none;">
                        <button class="inline-flex items-center justify-start rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-4 w-full">
                            <i data-lucide="file-text" class="w-4 h-4 mr-2"></i> Ver Contrato
                        </button>
                        <div class="text-sm space-y-2 text-gray-600">
                            <p><strong>Inicio:</strong> 1 Ene 2024</p>
                            <p><strong>Vencimiento:</strong> 31 Dic 2026</p>
                            <p><strong>Incremento:</strong> 5% anual</p>
                        </div>
                    </div>
                </div>
            `;
        } else {
            const msg = p.status === 'available' ? 'Local Disponible' : 'En Mantenimiento';
            content = `
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Local ${p.id}</h3></div>
                <div class="p-6 text-center py-12">
                    <i data-lucide="building-2" class="w-12 h-12 text-gray-300 mx-auto mb-2"></i>
                    <p class="text-gray-500">${msg}</p>
                </div>
            `;
        }
        
        panel.innerHTML = content;
        lucide.createIcons();
    }

    // Assign to window for onclick handlers generated in JS
    window.switchDetailTab = function(tab) {
        document.querySelectorAll('.dt-content').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.dt-btn').forEach(btn => {
            btn.classList.remove('border-blue-600', 'text-blue-600');
            btn.classList.add('border-transparent', 'text-gray-500');
        });
        
        document.getElementById('dt-' + tab).style.display = 'block';
        const targetBtn = document.getElementById('dt-btn-' + tab);
        targetBtn.classList.add('border-blue-600', 'text-blue-600');
        targetBtn.classList.remove('border-transparent', 'text-gray-500');
    }

    // Init
    document.addEventListener('DOMContentLoaded', () => {
        renderMap();
        renderList();
        lucide.createIcons();
    });
</script>

<?php include 'layout/footer.php'; ?>

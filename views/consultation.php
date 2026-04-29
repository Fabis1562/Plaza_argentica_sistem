<?php
// views/consultation.php
include 'layout/header.php';

$patientData = [
    'id' => 'PAC-001',
    'name' => 'Juan Pérez García',
    'age' => 45,
    'allergies' => ['Penicilina', 'Polen'],
    'lastVisit' => '10 Mar 2026 - Cardiología'
];
?>

<style>
    /* Estilos para modales */
    .modal { display: none; }
    .modal.active { display: flex; }
    
    /* Estilos para tabs */
    .tab-content { display: none; }
    .tab-content.active { display: block; }
</style>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <!-- Patient Info Header -->
    <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
        <div class="p-6">
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <h1 class="text-2xl font-bold text-gray-900"><?php echo htmlspecialchars($patientData['name']); ?></h1>
                    <p class="text-gray-600"><?php echo $patientData['age']; ?> años • ID: <?php echo $patientData['id']; ?></p>
                    <div class="flex gap-2 mt-2">
                        <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 border-red-200">
                            <i data-lucide="alert-triangle" class="w-3 h-3 mr-1"></i>
                            Alergias: <?php echo implode(', ', $patientData['allergies']); ?>
                        </span>
                    </div>
                </div>
                <div class="sm:text-right">
                    <p class="text-sm text-gray-600">Última cita</p>
                    <p class="font-medium"><?php echo htmlspecialchars($patientData['lastVisit']); ?></p>
                </div>
            </div>
        </div>
    </div>

    <!-- Main Consultation Area -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        <!-- Left Column - History & Vital Signs -->
        <div class="lg:col-span-3 space-y-4">
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-4 border-b"><h3 class="font-semibold text-sm">Historial Rápido</h3></div>
                <div class="p-4 space-y-3">
                    <div>
                        <p class="text-xs font-medium text-gray-600 mb-1">Últimos Diagnósticos</p>
                        <div class="space-y-1">
                            <p class="text-sm">• Hipertensión (5 Mar)</p>
                            <p class="text-sm">• Gripe común (10 Feb)</p>
                            <p class="text-sm">• Gastritis (20 Ene)</p>
                        </div>
                    </div>
                    <div>
                        <p class="text-xs font-medium text-gray-600 mb-1">Medicamentos Actuales</p>
                        <div class="space-y-1">
                            <p class="text-sm">• Enalapril 10mg</p>
                            <p class="text-sm">• Omeprazol 20mg</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Vital Signs -->
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-4 border-b"><h3 class="font-semibold text-sm">Signos Vitales</h3></div>
                <div class="p-4 space-y-3">
                    <div>
                        <label class="text-xs font-medium">Temperatura (°C)</label>
                        <input type="number" step="0.1" value="36.5" class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm mt-1">
                    </div>
                    <div>
                        <label class="text-xs font-medium">Presión Arterial</label>
                        <input type="text" value="120/80" class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm mt-1">
                    </div>
                    <div>
                        <label class="text-xs font-medium">Peso (kg)</label>
                        <input type="number" value="75" class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm mt-1">
                    </div>
                    <div>
                        <label class="text-xs font-medium">Talla (cm)</label>
                        <input type="number" value="170" class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm mt-1">
                    </div>
                </div>
            </div>
        </div>

        <!-- Center Column - Current Consultation -->
        <div class="lg:col-span-6 space-y-4">
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Consulta Actual</h3></div>
                <div class="p-6 space-y-4">
                    <div>
                        <label class="text-sm font-medium">Motivo de Consulta</label>
                        <textarea rows="2" class="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">Dolor de cabeza persistente</textarea>
                    </div>

                    <div class="relative">
                        <label class="text-sm font-medium">Diagnóstico (CIE-10)</label>
                        <input type="text" id="diagnosisInput" placeholder="Buscar diagnóstico..." oninput="searchDiagnosis(this.value)" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        
                        <div id="diagnosisDropdown" class="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-40 overflow-y-auto hidden">
                            <!-- Populated via JS -->
                        </div>
                        <p class="text-xs text-gray-500 mt-1">Busca en nuestro catálogo CIE-10 actualizado.</p>
                    </div>

                    <div>
                        <label class="text-sm font-medium">Notas de Evolución (SOAP)</label>
                        <textarea rows="6" placeholder="Subjetivo, Objetivo, Análisis, Plan..." class="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                    </div>
                </div>
            </div>

            <!-- Action Tabs -->
            <div class="w-full">
                <div class="flex border-b border-gray-200">
                    <button onclick="switchConsultationTab('recetas')" id="btn-recetas" class="flex-1 py-2 text-sm font-medium border-b-2 border-blue-600 text-blue-600">Recetas Activas</button>
                    <button onclick="switchConsultationTab('estudios')" id="btn-estudios" class="flex-1 py-2 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Estudios</button>
                    <button onclick="switchConsultationTab('proximas')" id="btn-proximas" class="flex-1 py-2 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Próximas Citas</button>
                </div>

                <div id="content-recetas" class="tab-content active mt-4">
                    <div class="rounded-xl border bg-card shadow bg-white p-6">
                        <div class="p-3 bg-green-50 rounded-lg border border-green-200">
                            <p class="font-medium text-sm">Enalapril 10mg</p>
                            <p class="text-xs text-gray-600">Cada 12 horas • 30 días</p>
                        </div>
                    </div>
                </div>
                <div id="content-estudios" class="tab-content mt-4">
                    <div class="rounded-xl border bg-card shadow bg-white p-6">
                        <p class="text-sm text-gray-500 text-center">No hay estudios recientes.</p>
                    </div>
                </div>
                <div id="content-proximas" class="tab-content mt-4">
                    <div class="rounded-xl border bg-card shadow bg-white p-6">
                        <p class="text-sm text-gray-500 text-center">No hay citas programadas urgentes.</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Column - Quick Actions -->
        <div class="lg:col-span-3 space-y-4">
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-4 border-b"><h3 class="font-semibold text-sm">Acciones Rápidas</h3></div>
                <div class="p-4 space-y-2">
                    <a href="prescriptions.php" class="inline-flex items-center justify-start whitespace-nowrap rounded-md text-sm font-medium border h-10 px-4 py-2 w-full border-blue-200 hover:bg-blue-50 text-blue-700 transition-colors">
                        <i data-lucide="pill" class="w-4 h-4 mr-2"></i> Prescribir Receta
                    </a>
                    <button onclick="openModal('study-modal')" class="inline-flex items-center justify-start whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 py-2 w-full">
                        <i data-lucide="activity" class="w-4 h-4 mr-2"></i> Solicitar Estudio
                    </button>
                    <button onclick="openModal('sick-leave-modal')" class="inline-flex items-center justify-start whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 py-2 w-full">
                        <i data-lucide="file-text" class="w-4 h-4 mr-2"></i> Incapacidad Médica
                    </button>
                    <button onclick="openModal('reference-modal')" class="inline-flex items-center justify-start whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 py-2 w-full">
                        <i data-lucide="clipboard" class="w-4 h-4 mr-2"></i> Emitir Referencia
                    </button>
                </div>
            </div>

            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-4 border-b"><h3 class="font-semibold text-sm">Plantillas Frecuentes</h3></div>
                <div class="p-4 space-y-2">
                    <button class="w-full text-left p-2 hover:bg-gray-50 rounded text-sm text-gray-700 border border-transparent hover:border-gray-200 transition-colors">
                        Consulta General de Rutina
                    </button>
                    <button class="w-full text-left p-2 hover:bg-gray-50 rounded text-sm text-gray-700 border border-transparent hover:border-gray-200 transition-colors">
                        Seguimiento Hipertensión
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Bottom Action Bar -->
    <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div class="max-w-7xl mx-auto flex justify-end gap-3 px-6">
            <a href="appointments.php" class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 py-2">
                Cancelar
            </a>
            <a href="appointments.php" class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 py-2">
                <i data-lucide="save" class="w-4 h-4 mr-2"></i> Guardar Borrador
            </a>
            <a href="appointments.php" class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 shadow">
                Finalizar Consulta
            </a>
        </div>
    </div>
</div>

<!-- --- MODALS --- -->
<!-- Modal: Solicitar Estudio -->
<div id="study-modal" class="modal fixed inset-0 z-50 items-center justify-center">
    <div class="absolute inset-0 bg-black/50" onclick="closeModal('study-modal')"></div>
    <div class="bg-white rounded-lg p-6 w-full max-w-md relative z-10 shadow-lg">
        <h2 class="text-xl font-semibold">Solicitar Estudio Médico</h2>
        <p class="text-sm text-gray-500 mb-4 mt-1">Genera una orden para laboratorio o imagenología.</p>
        
        <div id="study-success" class="hidden p-4 bg-green-50 text-green-800 rounded-lg items-center gap-3 mb-4">
            <i data-lucide="check-circle-2" class="w-5 h-5 text-green-600"></i> Operación guardada exitosamente.
        </div>
        
        <div id="study-form" class="space-y-4">
            <div>
                <label class="text-sm font-medium">Tipo de Estudio</label>
                <select class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1">
                    <option value="sangre">Biometría Hemática</option>
                    <option value="quimica">Química Sanguínea</option>
                    <option value="rayos">Rayos X de Tórax</option>
                    <option value="electro">Electrocardiograma</option>
                </select>
            </div>
            <div>
                <label class="text-sm font-medium">Indicaciones / Sospecha Clínica</label>
                <textarea class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1" placeholder="Ej. Descartar anemia..."></textarea>
            </div>
            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 h-10 px-4 py-2 w-full mt-2" onclick="showSuccess('study')">
                Crear Orden de Estudio
            </button>
        </div>
    </div>
</div>

<!-- Modal: Incapacidad -->
<div id="sick-leave-modal" class="modal fixed inset-0 z-50 items-center justify-center">
    <div class="absolute inset-0 bg-black/50" onclick="closeModal('sick-leave-modal')"></div>
    <div class="bg-white rounded-lg p-6 w-full max-w-md relative z-10 shadow-lg">
        <h2 class="text-xl font-semibold mb-4">Emitir Incapacidad</h2>
        
        <div id="sick-leave-success" class="hidden p-4 bg-green-50 text-green-800 rounded-lg items-center gap-3 mb-4">
            <i data-lucide="check-circle-2" class="w-5 h-5 text-green-600"></i> Operación guardada exitosamente.
        </div>
        
        <div id="sick-leave-form" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
                <div><label class="text-sm font-medium">Fecha de Inicio</label><input type="date" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"></div>
                <div><label class="text-sm font-medium">Días</label><input type="number" value="1" min="1" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"></div>
            </div>
            <div>
                <label class="text-sm font-medium">Justificación Clínica</label>
                <textarea class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1" placeholder="Reposo absoluto por cuadro viral agudo..."></textarea>
            </div>
            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 h-10 px-4 py-2 w-full mt-2" onclick="showSuccess('sick-leave')">
                Generar Incapacidad PDF
            </button>
        </div>
    </div>
</div>

<!-- Modal: Referencia -->
<div id="reference-modal" class="modal fixed inset-0 z-50 items-center justify-center">
    <div class="absolute inset-0 bg-black/50" onclick="closeModal('reference-modal')"></div>
    <div class="bg-white rounded-lg p-6 w-full max-w-md relative z-10 shadow-lg">
        <h2 class="text-xl font-semibold mb-4">Referencia a Especialista</h2>
        
        <div id="reference-success" class="hidden p-4 bg-green-50 text-green-800 rounded-lg items-center gap-3 mb-4">
            <i data-lucide="check-circle-2" class="w-5 h-5 text-green-600"></i> Operación guardada exitosamente.
        </div>
        
        <div id="reference-form" class="space-y-4">
            <div>
                <label class="text-sm font-medium">Especialidad Requerida</label>
                <select class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1">
                    <option>Neurología</option>
                    <option>Dermatología</option>
                    <option>Traumatología</option>
                </select>
            </div>
            <div>
                <label class="text-sm font-medium">Motivo de la Derivación</label>
                <textarea class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1" placeholder="Se deriva paciente para valoración por especialista debido a..."></textarea>
            </div>
            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 h-10 px-4 py-2 w-full mt-2" onclick="showSuccess('reference')">
                Emitir Hoja de Referencia
            </button>
        </div>
    </div>
</div>

<script>
    // Tab Logic
    function switchConsultationTab(tabId) {
        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        document.getElementById('content-' + tabId).classList.add('active');
        
        const btns = ['recetas', 'estudios', 'proximas'];
        btns.forEach(btn => {
            const el = document.getElementById('btn-' + btn);
            if(btn === tabId) {
                el.classList.add('border-blue-600', 'text-blue-600');
                el.classList.remove('border-transparent', 'text-gray-500');
            } else {
                el.classList.remove('border-blue-600', 'text-blue-600');
                el.classList.add('border-transparent', 'text-gray-500');
            }
        });
    }

    // Modal Logic
    function openModal(id) {
        document.getElementById(id).classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Reset form states
        const prefix = id.replace('-modal', '');
        const successEl = document.getElementById(prefix + '-success');
        const formEl = document.getElementById(prefix + '-form');
        if(successEl) { successEl.classList.add('hidden'); successEl.classList.remove('flex'); }
        if(formEl) formEl.classList.remove('hidden');
    }
    
    function closeModal(id) {
        document.getElementById(id).classList.remove('active');
        document.body.style.overflow = '';
    }

    function showSuccess(prefix) {
        const successEl = document.getElementById(prefix + '-success');
        const formEl = document.getElementById(prefix + '-form');
        
        formEl.classList.add('hidden');
        successEl.classList.remove('hidden');
        successEl.classList.add('flex');
        
        setTimeout(() => {
            closeModal(prefix + '-modal');
        }, 2000);
    }

    // CIE-10 Mock Search
    const mockDiagnosis = ['J00 - Resfriado común', 'I10 - Hipertensión esencial', 'K29 - Gastritis y duodenitis'];
    
    function searchDiagnosis(query) {
        const dropdown = document.getElementById('diagnosisDropdown');
        if(query.length > 2) {
            dropdown.innerHTML = '';
            mockDiagnosis.forEach(diag => {
                if(diag.toLowerCase().includes(query.toLowerCase())) {
                    const div = document.createElement('div');
                    div.className = 'px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm';
                    div.innerText = diag;
                    div.onclick = function() {
                        document.getElementById('diagnosisInput').value = diag;
                        dropdown.classList.add('hidden');
                    };
                    dropdown.appendChild(div);
                }
            });
            if(dropdown.children.length > 0) {
                dropdown.classList.remove('hidden');
            } else {
                dropdown.classList.add('hidden');
            }
        } else {
            dropdown.classList.add('hidden');
        }
    }
</script>

<?php include 'layout/footer.php'; ?>

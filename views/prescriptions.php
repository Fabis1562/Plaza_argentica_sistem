<?php
// views/prescriptions.php
include 'layout/header.php';

$userRole = $_SESSION['user_role'] ?? 'admin';
$userName = $_SESSION['user_name'] ?? 'Dr. Carlos Martínez';
$isPatient = ($userRole === 'paciente');
?>

<div class="p-6 space-y-6 print:p-0 print:space-y-0 max-w-7xl mx-auto pb-24">
    
    <!-- Hide headers when printing -->
    <div class="flex items-center justify-between print:hidden">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">
                <?php echo $isPatient ? 'Mis Recetas Médicas' : 'Prescripción Electrónica'; ?>
            </h1>
            <p class="text-gray-500 mt-1">
                <?php echo $isPatient ? 'Historial y previsualización de tus recetas' : 'Sistema integrado de recetas médicas y dispensación'; ?>
            </p>
        </div>
    </div>

    <div class="grid grid-cols-1 gap-6 <?php echo $isPatient ? 'max-w-3xl mx-auto' : 'lg:grid-cols-3'; ?> print:block print:w-full">
        
        <?php if (!$isPatient): ?>
        <!-- Left - Prescription Form -->
        <div class="lg:col-span-2 space-y-6 print:hidden">
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Información del Paciente</h3></div>
                <div class="p-6 space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="text-sm font-medium">Paciente</label>
                            <select id="patientSelect" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1" onchange="updatePreview()">
                                <option value="1">Juan Pérez García</option>
                                <option value="2">María García López</option>
                                <option value="3">Carlos Martínez</option>
                            </select>
                        </div>
                        <div>
                            <label class="text-sm font-medium">Fecha de Emisión</label>
                            <input type="date" id="emissionDate" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1" value="<?php echo date('Y-m-d'); ?>" onchange="updatePreview()">
                        </div>
                    </div>
                </div>
            </div>

            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Búsqueda de Medicamentos (Catálogo Vademécum)</h3></div>
                <div class="p-6">
                    <div class="space-y-4">
                        <div class="relative">
                            <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"></i>
                            <input type="text" id="medSearch" placeholder="Buscar medicamento activo o comercial..." class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm" oninput="searchVademecum(this.value)">
                        </div>
                        <div id="vademecumResults" class="border border-gray-200 rounded-lg divide-y max-h-40 overflow-y-auto hidden">
                            <!-- Populated via JS -->
                        </div>
                    </div>
                </div>
            </div>

            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-6 border-b flex justify-between items-center">
                    <h3 class="font-semibold text-lg">Medicamentos a Prescribir</h3>
                    <button onclick="addMedicationRow()" class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-9 px-3">
                        <i data-lucide="plus" class="w-4 h-4 mr-2"></i> Agregar Manual
                    </button>
                </div>
                <div class="p-6">
                    <div id="medicationsList" class="space-y-4">
                        <!-- Dynamic rows -->
                    </div>
                    <div id="emptyMedications" class="text-center py-8 text-gray-500 border-2 border-dashed rounded-lg bg-gray-50">
                        <p>La receta está vacía</p>
                    </div>
                </div>
            </div>
            
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white">
                <div class="p-4 border-b"><h3 class="font-semibold text-sm">Historial de Recetas del Paciente</h3></div>
                <div class="p-4">
                    <div class="space-y-2">
                        <div class="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                            <div>
                                <p class="font-medium text-sm text-gray-900">10 Ene 2026</p>
                                <p class="text-xs text-gray-600">Amoxicilina 500mg, Ibuprofeno</p>
                            </div>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50 h-9 px-3">
                                <i data-lucide="eye" class="w-4 h-4 mr-2"></i> Ver
                            </button>
                        </div>
                        <div class="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                            <div>
                                <p class="font-medium text-sm text-gray-900">15 Feb 2026</p>
                                <p class="text-xs text-gray-600">Enalapril 10mg</p>
                            </div>
                            <button class="inline-flex items-center justify-center rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50 h-9 px-3">
                                <i data-lucide="eye" class="w-4 h-4 mr-2"></i> Ver
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <?php endif; ?>

        <!-- Right - Preview -->
        <div class="space-y-6 print:space-y-0 print:w-full">
            <div class="rounded-xl bg-card text-card-foreground print:shadow-none print:border-none <?php echo $isPatient ? 'shadow-lg border border-blue-100' : ''; ?>">
                
                <div class="p-4 border-b print:hidden <?php echo $isPatient ? 'bg-white rounded-t-xl' : ''; ?>">
                    <h3 class="font-semibold text-sm">Previsualización Oficial de Receta</h3>
                </div>
                
                <div class="p-6 print:p-0">
                    <div class="relative bg-white p-8 rounded-lg border border-gray-200 min-h-[500px] print:border-none print:min-h-screen print:p-0">
                        
                        <?php if ($isPatient): ?>
                        <div class="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-10">
                            <p class="text-5xl font-black text-red-600 border-[10px] border-red-600 p-6 rounded-xl transform -rotate-45 text-center leading-none">
                                RECETA NO VÁLIDA<br/>PARA SURTIRSE
                            </p>
                        </div>
                        <?php endif; ?>

                        <div class="relative z-10 flex flex-col h-full min-h-[500px]">
                            <!-- Header / Logo -->
                            <div class="text-center border-b-2 border-blue-900 pb-6 flex items-center justify-between shrink-0">
                                <div class="text-left w-1/3">
                                    <h3 class="font-black text-2xl text-blue-900 tracking-tight">TORRE</h3>
                                    <h3 class="font-black text-2xl text-blue-500 tracking-tighter -mt-2">ARGÉNTICA</h3>
                                </div>
                                <div class="w-2/3 text-right">
                                    <p class="font-bold text-lg text-gray-900"><?php echo htmlspecialchars($userName); ?></p>
                                    <p class="text-sm text-gray-600 font-medium">Medicina General - Céd. Prof. 1234567</p>
                                    <p class="text-xs text-gray-500">Av. Las Palmas 500, Consultorio 4A, Torre A</p>
                                    <p class="text-xs text-gray-500">Tel: (55) 1234-5678</p>
                                </div>
                            </div>

                            <div class="flex justify-between items-end bg-gray-50 p-4 rounded-lg border border-gray-100 mt-6 shrink-0">
                                <div>
                                    <p class="text-sm"><strong>Paciente:</strong> <span id="previewPatientName">Juan Pérez García</span></p>
                                    <p class="text-sm"><strong>Edad:</strong> 45 años</p>
                                    <p class="text-sm mt-1"><strong>Diagnóstico:</strong> Infección respiratoria aguda</p>
                                </div>
                                <div class="text-right">
                                    <p class="text-sm"><strong>Fecha:</strong> <span id="previewDate"><?php echo date('d/m/Y'); ?></span></p>
                                    <p class="text-sm"><strong>Folio:</strong> REC-<span id="previewFolio"><?php echo rand(1000, 9999); ?></span></p>
                                </div>
                            </div>

                            <div class="pt-6 grow">
                                <h2 class="text-2xl font-serif text-blue-900 mb-6 italic">Rx</h2>
                                <div id="previewMedications" class="space-y-5">
                                    <!-- Populated via JS -->
                                </div>
                            </div>

                            <!-- Footer / QR / Firma -->
                            <div class="pt-8 flex items-end justify-between border-t mt-8 shrink-0">
                                <div class="w-24 h-24 bg-white border border-gray-300 rounded flex flex-col items-center justify-center shadow-sm">
                                    <i data-lucide="qr-code" class="w-16 h-16 text-gray-800"></i>
                                    <span class="text-[8px] mt-1 text-gray-400">Validar Folio</span>
                                </div>
                                <div class="text-center w-64">
                                    <div class="border-b border-black mb-2 h-16 relative">
                                        <span class="absolute bottom-1 left-0 right-0 font-cursive text-3xl text-blue-800 opacity-60 transform -rotate-6">Firma Médico</span>
                                    </div>
                                    <p class="text-xs font-bold text-gray-900"><?php echo htmlspecialchars($userName); ?></p>
                                    <p class="text-[10px] text-gray-500">Firma Autógrafa / Electrónica</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <?php if (!$isPatient): ?>
                    <div class="mt-4 print:hidden">
                        <span class="inline-flex items-center justify-center rounded-full border px-2.5 py-2 text-sm font-semibold w-full bg-blue-50 text-blue-700 border-blue-200" id="totalMedsBadge">
                            Total: 0 medicamento(s) en la receta
                        </span>
                    </div>
                    <?php endif; ?>
                </div>
            </div>

            <!-- Acción buttons -->
            <div class="rounded-xl border bg-card text-card-foreground shadow bg-white print:hidden">
                <div class="p-4 border-b"><h3 class="font-semibold text-sm">Acciones de Emisión</h3></div>
                <div class="p-4 space-y-3">
                    <div id="successMsg" class="hidden p-3 bg-green-50 text-green-700 text-sm font-medium rounded-lg items-center gap-2">
                        <i data-lucide="check-circle-2" class="w-4 h-4"></i> Receta validada y sellada exitosamente.
                    </div>
                    
                    <?php if ($isPatient): ?>
                        <button class="inline-flex items-center justify-start rounded-md text-base font-medium bg-slate-900 text-white h-12 px-4 w-full hover:bg-slate-800" onclick="window.print()">
                            <i data-lucide="download" class="w-5 h-5 mr-3"></i> Descargar Copia (No Válida)
                        </button>
                    <?php else: ?>
                        <button class="inline-flex items-center justify-start rounded-md text-base font-medium bg-blue-600 text-white hover:bg-blue-700 h-12 px-4 w-full transition-colors" onclick="showSuccess()"> 
                            <i data-lucide="save" class="w-5 h-5 mr-3"></i> Firmar y Guardar Receta 
                        </button>
                        <button class="inline-flex items-center justify-start rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 w-full" onclick="window.print()"> 
                            <i data-lucide="printer" class="w-4 h-4 mr-2 text-gray-600"></i> Imprimir con Formato Oficial
                        </button>
                        <button class="inline-flex items-center justify-start rounded-md text-sm font-medium border border-input bg-background hover:bg-slate-100 h-10 px-4 w-full"> 
                            <i data-lucide="send" class="w-4 h-4 mr-2 text-gray-600"></i> Enviar directo a Farmacia
                        </button>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </div>
</div>

<script>
    let medications = [];
    let medIdCounter = 1;

    const vademecumDB = [
        { name: 'Paracetamol 500mg', generic: true, brand: 'Tempra' },
        { name: 'Ibuprofeno 400mg', generic: true, brand: 'Advil' },
        { name: 'Amoxicilina 500mg', generic: true, brand: 'Amoxil' },
        { name: 'Omeprazol 20mg', generic: true, brand: 'Losec' },
        { name: 'Losartán 50mg', generic: true, brand: 'Cozaar' }
    ];

    function searchVademecum(query) {
        const results = document.getElementById('vademecumResults');
        if (query.length < 2) {
            results.classList.add('hidden');
            return;
        }

        const filtered = vademecumDB.filter(m => m.name.toLowerCase().includes(query.toLowerCase()) || (m.brand && m.brand.toLowerCase().includes(query.toLowerCase())));
        
        if (filtered.length > 0) {
            results.innerHTML = '';
            filtered.forEach(med => {
                const btn = document.createElement('button');
                btn.className = 'w-full text-left p-3 hover:bg-blue-50 flex items-center justify-between transition-colors';
                const label = med.generic ? 'Genérico Intercambiable' : 'Patente';
                const brandStr = med.brand ? med.brand : 'Genérico';
                btn.innerHTML = `
                    <div>
                        <p class="font-medium text-sm text-gray-900">${med.name}</p>
                        <p class="text-xs text-gray-500">${label} • Disponible en farmacia de torre</p>
                    </div>
                    <i data-lucide="plus" class="w-5 h-5 text-blue-600 bg-blue-100 p-1 rounded-full"></i>
                `;
                btn.onclick = function() {
                    addMedicationRow(`${med.name} (${brandStr})`);
                    document.getElementById('medSearch').value = '';
                    results.classList.add('hidden');
                };
                results.appendChild(btn);
            });
            lucide.createIcons();
            results.classList.remove('hidden');
        } else {
            results.classList.add('hidden');
        }
    }

    function addMedicationRow(name = '') {
        const id = medIdCounter++;
        medications.push({ id, name, dose: '', frequency: '', duration: '', instructions: '' });
        renderMedications();
    }

    function removeMedication(id) {
        medications = medications.filter(m => m.id !== id);
        renderMedications();
    }

    function updateMed(id, field, value) {
        const med = medications.find(m => m.id === id);
        if (med) {
            med[field] = value;
            updatePreview();
        }
    }

    function renderMedications() {
        const container = document.getElementById('medicationsList');
        const emptyState = document.getElementById('emptyMedications');
        
        if(container) {
            container.innerHTML = '';
            
            if (medications.length === 0) {
                emptyState.style.display = 'block';
            } else {
                emptyState.style.display = 'none';
                medications.forEach((med, index) => {
                    const div = document.createElement('div');
                    div.className = 'border border-gray-200 rounded-lg p-4 space-y-3 bg-gray-50';
                    div.innerHTML = `
                        <div class="flex items-start justify-between">
                            <p class="font-bold text-gray-800">Medicamento ${index + 1}</p>
                            <button onclick="removeMedication(${med.id})" class="inline-flex items-center justify-center rounded-md text-sm font-medium hover:bg-red-100 h-8 w-8 text-red-600">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                            </button>
                        </div>
                        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            <div class="col-span-2 lg:col-span-1">
                                <label class="text-xs font-medium">Nombre</label>
                                <input type="text" value="${med.name}" oninput="updateMed(${med.id}, 'name', this.value)" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm mt-1">
                            </div>
                            <div>
                                <label class="text-xs font-medium">Dosis</label>
                                <input type="text" value="${med.dose}" oninput="updateMed(${med.id}, 'dose', this.value)" placeholder="Ej: 1 tableta" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm mt-1">
                            </div>
                            <div>
                                <label class="text-xs font-medium">Frecuencia</label>
                                <select onchange="updateMed(${med.id}, 'frequency', this.value)" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm mt-1">
                                    <option value="" ${med.frequency===''?'selected':''}>Seleccionar</option>
                                    <option value="cada 4 horas" ${med.frequency==='cada 4 horas'?'selected':''}>Cada 4 horas</option>
                                    <option value="cada 6 horas" ${med.frequency==='cada 6 horas'?'selected':''}>Cada 6 horas</option>
                                    <option value="cada 8 horas" ${med.frequency==='cada 8 horas'?'selected':''}>Cada 8 horas</option>
                                    <option value="cada 12 horas" ${med.frequency==='cada 12 horas'?'selected':''}>Cada 12 horas</option>
                                    <option value="cada 24 horas" ${med.frequency==='cada 24 horas'?'selected':''}>Cada 24 horas</option>
                                </select>
                            </div>
                            <div>
                                <label class="text-xs font-medium">Duración (días)</label>
                                <input type="number" value="${med.duration}" oninput="updateMed(${med.id}, 'duration', this.value)" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm mt-1">
                            </div>
                        </div>
                        <div>
                            <label class="text-xs font-medium">Indicaciones Especiales</label>
                            <textarea rows="2" oninput="updateMed(${med.id}, 'instructions', this.value)" class="flex min-h-[60px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm mt-1" placeholder="Instrucciones adicionales...">${med.instructions}</textarea>
                        </div>
                    `;
                    container.appendChild(div);
                });
                lucide.createIcons();
            }
        }
        updatePreview();
    }

    function updatePreview() {
        const previewEl = document.getElementById('previewMedications');
        const badge = document.getElementById('totalMedsBadge');
        
        // Update patient info
        const select = document.getElementById('patientSelect');
        if(select) {
            const patientName = select.options[select.selectedIndex].text;
            document.getElementById('previewPatientName').innerText = patientName;
        }

        // Update date
        const dateInput = document.getElementById('emissionDate');
        if(dateInput) {
            document.getElementById('previewDate').innerText = dateInput.value;
        }

        // Update Medications
        if (medications.length === 0) {
            previewEl.innerHTML = '<p class="text-gray-400 italic">No hay medicamentos en la receta.</p>';
            if(badge) badge.innerText = 'Total: 0 medicamento(s) en la receta';
        } else {
            previewEl.innerHTML = '';
            medications.forEach((med, idx) => {
                const div = document.createElement('div');
                div.className = 'text-sm pb-3 border-b border-dashed border-gray-200 last:border-0';
                const instrHtml = med.instructions ? `<p class="text-gray-600 bg-gray-50 inline-block p-1 rounded mt-1">Indicaciones extra: ${med.instructions}</p>` : '';
                div.innerHTML = `
                    <p class="font-bold text-base text-gray-900">${idx + 1}. ${med.name || '[Medicamento sin nombre]'}</p>
                    <div class="pl-4 mt-1 space-y-1">
                        <p class="text-gray-800">
                            Tomar <span class="font-semibold">${med.dose || 'XXX'}</span> 
                            cada <span class="font-semibold">${med.frequency || 'XXX'}</span> 
                            por <span class="font-semibold">${med.duration || 'XXX'} días</span>.
                        </p>
                        ${instrHtml}
                    </div>
                `;
                previewEl.appendChild(div);
            });
            if(badge) badge.innerText = `Total: ${medications.length} medicamento(s) en la receta`;
        }
    }

    function showSuccess() {
        const msg = document.getElementById('successMsg');
        msg.classList.remove('hidden');
        msg.classList.add('flex');
        setTimeout(() => {
            msg.classList.add('hidden');
            msg.classList.remove('flex');
        }, 3000);
    }

    // Initialize with one empty row if doctor
    <?php if (!$isPatient): ?>
    document.addEventListener('DOMContentLoaded', () => {
        addMedicationRow('Paracetamol 500mg (Tempra)');
    });
    <?php endif; ?>
</script>

<?php include 'layout/footer.php'; ?>

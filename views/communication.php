<?php
// views/communication.php
include 'layout/header.php';
?>

<style>
    .tab-content { display: none; }
    .tab-content.active { display: block; }
</style>

<div class="p-6 space-y-6 max-w-7xl mx-auto pb-24">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 class="text-3xl font-bold text-gray-900">Comunicación y Marketing</h1>
            <p class="text-gray-500 mt-1">Gestión de redes sociales e integraciones Meta</p>
        </div>
        
        <!-- Meta Integration Button -->
        <button id="btnConnect" onclick="handleConnect()" class="inline-flex items-center justify-center rounded-md text-sm font-medium transition-all bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2">
            <i data-lucide="link" class="w-4 h-4 mr-2" id="connectIcon"></i> 
            <span id="connectText">Conectar a Meta for Business</span>
        </button>
    </div>

    <!-- Social Media Summary -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div id="card-facebook" class="rounded-xl border bg-card shadow bg-white p-6 opacity-70 transition-opacity">
            <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium text-blue-800 flex items-center gap-1">Facebook</span>
                <span id="badge-facebook" class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-gray-50 text-gray-600">Offline</span>
            </div>
            <p id="metrics-facebook-followers" class="text-2xl font-bold">---</p>
            <div class="flex items-center gap-1 text-green-600 text-sm mt-1">
                <i data-lucide="trending-up" class="w-4 h-4"></i>
                <span id="metrics-facebook-growth">--- este mes</span>
            </div>
        </div>

        <div id="card-instagram" class="rounded-xl border bg-card shadow bg-white p-6 opacity-70 transition-opacity">
            <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium text-pink-700 flex items-center gap-1">Instagram</span>
                <span id="badge-instagram" class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-gray-50 text-gray-600">Offline</span>
            </div>
            <p id="metrics-instagram-followers" class="text-2xl font-bold">---</p>
            <div class="flex items-center gap-1 text-green-600 text-sm mt-1">
                <i data-lucide="trending-up" class="w-4 h-4"></i>
                <span id="metrics-instagram-growth">--- este mes</span>
            </div>
        </div>

        <div class="rounded-xl border bg-card shadow bg-white p-6">
            <div class="flex items-center justify-between mb-2">
                <span class="text-sm text-gray-600">Reseñas Google</span>
                <div class="flex items-center gap-1">
                    <i data-lucide="star" class="w-4 h-4 fill-yellow-400 text-yellow-400"></i>
                    <span class="font-semibold">4.7</span>
                </div>
            </div>
            <p class="text-2xl font-bold">156</p>
            <p class="text-sm text-gray-600 mt-1">reseñas totales</p>
        </div>

        <div class="rounded-xl border bg-card shadow bg-white p-6">
            <div class="flex items-center justify-between mb-2">
                <span class="text-sm text-gray-600">Bandeja Meta Base</span>
                <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-orange-50 text-orange-700 border-orange-200">8 nuevos</span>
            </div>
            <p class="text-2xl font-bold">15</p>
            <p class="text-sm text-gray-600 mt-1">respuesta prom: 2h</p>
        </div>
    </div>

    <!-- Tabs -->
    <div class="w-full">
        <div class="flex overflow-x-auto border-b border-gray-200 hide-scrollbar gap-2 mb-6">
            <button onclick="switchTab('publicaciones')" id="btn-publicaciones" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-blue-600 text-blue-600">Publicaciones API</button>
            <button onclick="switchTab('mensajes')" id="btn-mensajes" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Inbox Unificado</button>
            <button onclick="switchTab('campanas')" id="btn-campanas" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Campañas Ads</button>
            <button onclick="switchTab('comunidad')" id="btn-comunidad" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Comunidad</button>
            <button onclick="switchTab('reglamentos')" id="btn-reglamentos" class="tab-btn whitespace-nowrap py-3 px-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700">Reglamentos</button>
        </div>

        <!-- Tab: Publicaciones -->
        <div id="tab-publicaciones" class="tab-content active">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- Lanzador -->
                <div class="rounded-xl border bg-card shadow bg-white">
                    <div class="p-6 border-b"><h3 class="font-semibold text-lg">Lanzador de Contenido (Meta API)</h3></div>
                    <div class="p-6 space-y-4">
                        <div id="api-warning" class="p-3 bg-blue-50 text-blue-800 rounded-md text-sm border border-blue-200">
                            Aviso: Debes conectar la API de Meta para enviar publicaciones reales o simular el entorno.
                        </div>
                        
                        <textarea id="postContent" rows="5" class="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm disabled:opacity-50" placeholder="Conecta con Meta para escribir..." disabled></textarea>
                        
                        <div class="flex gap-2">
                            <button id="btnMedia" class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background h-9 px-3 disabled:opacity-50" disabled>Agregar Medio</button>
                            <button id="btnSchedule" class="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background h-9 px-3 disabled:opacity-50" disabled>
                                <i data-lucide="calendar" class="w-4 h-4 mr-2"></i> Programar
                            </button>
                        </div>
                        
                        <div class="flex items-center gap-2">
                            <span class="text-sm text-gray-600">Destinos API:</span>
                            <span id="badge-dest-fb" onclick="togglePlatform('Facebook')" class="platform-badge cursor-pointer inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-blue-600 text-white transition-opacity opacity-50 pointer-events-none">
                                Facebook Page
                            </span>
                            <span id="badge-dest-ig" onclick="togglePlatform('Instagram')" class="platform-badge cursor-pointer inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-opacity opacity-50 pointer-events-none">
                                Instagram Business
                            </span>
                        </div>

                        <button id="btnPublish" onclick="handlePublish()" disabled class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-slate-900 text-white h-10 px-4 py-2 w-full disabled:opacity-50 transition-colors">
                            <i data-lucide="send" class="w-4 h-4 mr-2" id="publishIcon"></i> 
                            <span id="publishText">Habilitar Publicación (POST /feed)</span>
                        </button>
                    </div>
                </div>

                <!-- Historial -->
                <div class="rounded-xl border bg-card shadow bg-white">
                    <div class="p-6 border-b"><h3 class="font-semibold text-lg">Historial de Posts (Graph API)</h3></div>
                    <div class="p-6 space-y-3" id="post-history">
                        <?php
                        $posts = [
                            ['date' => '16 Mar 2026', 'content' => 'Nuevos horarios de atención...', 'likes' => 45, 'comments' => 8, 'platform' => 'Facebook'],
                            ['date' => '14 Mar 2026', 'content' => 'Tips preventivos...', 'likes' => 67, 'comments' => 12, 'platform' => 'Instagram'],
                            ['date' => '12 Mar 2026', 'content' => 'Promoción especial marzo...', 'likes' => 89, 'comments' => 23, 'platform' => 'Facebook'],
                        ];
                        foreach($posts as $p):
                        ?>
                        <div class="p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-start justify-between mb-2">
                                <div class="flex-1">
                                    <p class="text-sm font-medium"><?php echo $p['content']; ?></p>
                                    <p class="text-xs text-gray-500 mt-1"><?php echo $p['date']; ?> • <?php echo $p['platform']; ?></p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 text-xs text-gray-600">
                                <span><?php echo $p['likes']; ?> me gusta</span>
                                <span><?php echo $p['comments']; ?> interacciones</span>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <!-- Tab: Mensajes -->
        <div id="tab-mensajes" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white">
                <div class="p-6 border-b"><h3 class="font-semibold text-lg">Bandeja Unificada (Webhooks Meta)</h3></div>
                <div class="p-6">
                    <div class="space-y-2">
                        <?php
                        $mensajes = [
                            ['from' => 'María González', 'platform' => 'Messenger', 'message' => 'Hola, quisiera información sobre locales...', 'time' => '10:30 AM', 'unread' => true],
                            ['from' => 'Carlos Pérez', 'platform' => 'IG Direct', 'message' => '¿Tienen disponibilidad en Torre A...?', 'time' => '9:45 AM', 'unread' => true],
                            ['from' => 'Ana Martínez', 'platform' => 'WhatsApp API', 'message' => 'Gracias por la consulta...', 'time' => 'Ayer', 'unread' => false],
                        ];
                        foreach($mensajes as $m):
                        ?>
                        <div class="p-4 rounded-lg <?php echo $m['unread'] ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'; ?>">
                            <div class="flex items-start justify-between">
                                <div>
                                    <div class="flex items-center gap-2 mb-1">
                                        <p class="font-medium text-sm"><?php echo $m['from']; ?></p>
                                        <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold"><?php echo $m['platform']; ?></span>
                                        <?php if($m['unread']): ?>
                                            <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-blue-600 text-white">Nuevo Webhook</span>
                                        <?php endif; ?>
                                    </div>
                                    <p class="text-sm text-gray-700"><?php echo $m['message']; ?></p>
                                    <p class="text-xs text-gray-500 mt-1"><?php echo $m['time']; ?></p>
                                </div>
                                <button class="inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-3 
                                    <?php echo $m['unread'] ? 'bg-slate-900 text-white hover:bg-slate-800' : 'border border-input hover:bg-slate-100'; ?>">
                                    Responder
                                </button>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <div id="tab-campanas" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white p-6 text-center text-gray-500 py-12">Datos sincronizados con Meta Ads Manager</div>
        </div>
        <div id="tab-comunidad" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white p-6 text-center text-gray-500 py-12">Foros y debates desactivados</div>
        </div>
        <div id="tab-reglamentos" class="tab-content">
            <div class="rounded-xl border bg-card shadow bg-white p-6 text-center text-gray-500 py-12">Vista de comunicados internos (Email)</div>
        </div>
    </div>
</div>

<script>
    let isConnected = false;
    let selectedPlatforms = ['Facebook'];

    function switchTab(tabId) {
        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        document.getElementById('tab-' + tabId).classList.add('active');
        
        const tabs = ['publicaciones', 'mensajes', 'campanas', 'comunidad', 'reglamentos'];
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

    function handleConnect() {
        if(isConnected) return;
        const btn = document.getElementById('btnConnect');
        const icon = document.getElementById('connectIcon');
        const text = document.getElementById('connectText');
        
        btn.classList.add('opacity-80', 'cursor-not-allowed');
        icon.setAttribute('data-lucide', 'loader-2');
        icon.classList.add('animate-spin');
        text.innerText = 'Conectando API...';
        lucide.createIcons();
        
        setTimeout(() => {
            isConnected = true;
            btn.classList.remove('opacity-80', 'cursor-not-allowed', 'bg-blue-600', 'hover:bg-blue-700');
            btn.classList.add('bg-green-600', 'hover:bg-green-700');
            icon.classList.remove('animate-spin');
            icon.setAttribute('data-lucide', 'check');
            text.innerText = 'Vinculado con Meta';
            lucide.createIcons();

            // Update Metrics Cards
            document.getElementById('card-facebook').classList.remove('opacity-70');
            document.getElementById('card-instagram').classList.remove('opacity-70');
            
            document.getElementById('badge-facebook').className = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-green-50 text-green-700 border-green-200";
            document.getElementById('badge-facebook').innerText = "Sincronizado";
            
            document.getElementById('badge-instagram').className = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-green-50 text-green-700 border-green-200";
            document.getElementById('badge-instagram').innerText = "Sincronizado";

            document.getElementById('metrics-facebook-followers').innerText = "12,450";
            document.getElementById('metrics-facebook-growth').innerText = "+5.2% este mes";
            
            document.getElementById('metrics-instagram-followers').innerText = "8,920";
            document.getElementById('metrics-instagram-growth').innerText = "+8.4% este mes";

            // Enable Publish Form
            document.getElementById('api-warning').style.display = 'none';
            const textarea = document.getElementById('postContent');
            textarea.disabled = false;
            textarea.placeholder = "¿Qué novedades hay en Torre Argentica hoy?";
            
            document.getElementById('btnMedia').disabled = false;
            document.getElementById('btnSchedule').disabled = false;
            
            const btnPublish = document.getElementById('btnPublish');
            btnPublish.disabled = false;
            document.getElementById('publishText').innerText = 'Publicar ahora';

            // Enable badges
            document.querySelectorAll('.platform-badge').forEach(b => {
                b.classList.remove('opacity-50', 'pointer-events-none');
            });
            updatePlatformBadges();
            
            textarea.addEventListener('input', checkPublishState);
        }, 1500);
    }

    function togglePlatform(platform) {
        if(!isConnected) return;
        if(selectedPlatforms.includes(platform)) {
            selectedPlatforms = selectedPlatforms.filter(p => p !== platform);
        } else {
            selectedPlatforms.push(platform);
        }
        updatePlatformBadges();
        checkPublishState();
    }

    function updatePlatformBadges() {
        const fb = document.getElementById('badge-dest-fb');
        const ig = document.getElementById('badge-dest-ig');
        
        if(selectedPlatforms.includes('Facebook')) {
            fb.classList.add('bg-blue-600', 'text-white');
        } else {
            fb.classList.remove('bg-blue-600', 'text-white');
        }

        if(selectedPlatforms.includes('Instagram')) {
            ig.classList.add('bg-pink-600', 'text-white');
        } else {
            ig.classList.remove('bg-pink-600', 'text-white');
        }
    }

    function checkPublishState() {
        const text = document.getElementById('postContent').value.trim();
        const btn = document.getElementById('btnPublish');
        btn.disabled = text.length === 0 || selectedPlatforms.length === 0;
    }

    function handlePublish() {
        const text = document.getElementById('postContent').value.trim();
        if(!text || selectedPlatforms.length === 0) return;

        const btn = document.getElementById('btnPublish');
        const icon = document.getElementById('publishIcon');
        const span = document.getElementById('publishText');
        
        btn.disabled = true;
        icon.setAttribute('data-lucide', 'loader-2');
        icon.classList.add('animate-spin');
        span.innerText = 'Subiendo a Meta...';
        lucide.createIcons();

        setTimeout(() => {
            icon.classList.remove('animate-spin');
            icon.setAttribute('data-lucide', 'check');
            span.innerText = '¡Publicado con éxito!';
            btn.classList.add('bg-green-600', 'hover:bg-green-700');
            lucide.createIcons();
            
            // Add to history
            const history = document.getElementById('post-history');
            const newPost = document.createElement('div');
            newPost.className = 'p-3 bg-gray-50 rounded-lg border border-green-200 shadow-sm';
            newPost.innerHTML = `
                <div class="flex items-start justify-between mb-2">
                    <div class="flex-1">
                        <p class="text-sm font-medium">${text}</p>
                        <p class="text-xs text-gray-500 mt-1">Ahora mismo • ${selectedPlatforms.join(', ')}</p>
                    </div>
                </div>
                <div class="flex items-center gap-4 text-xs text-gray-600">
                    <span>0 me gusta</span>
                    <span>0 interacciones</span>
                </div>
            `;
            history.insertBefore(newPost, history.firstChild);
            
            document.getElementById('postContent').value = '';

            setTimeout(() => {
                icon.setAttribute('data-lucide', 'send');
                span.innerText = 'Publicar ahora';
                btn.classList.remove('bg-green-600', 'hover:bg-green-700');
                btn.disabled = true;
                lucide.createIcons();
            }, 3000);

        }, 1500);
    }
</script>

<?php include 'layout/footer.php'; ?>

<?php
session_start();

// Handle login POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'login') {
    $role = $_POST['role'] ?? '';
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';
    
    // Aquí iría tu lógica de conexión a la base de datos para verificar
    // Por ahora, simulamos éxito para continuar
    if (!empty($role) && !empty($username) && !empty($password)) {
        $_SESSION['user_role'] = $role;
        $_SESSION['user_name'] = $username;
        header("Location: dashboard.php");
        exit;
    } else {
        $error = "Por favor, completa todos los campos y selecciona un rol.";
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Iniciar Sesión - Torre Argentica</title>
    <link rel="stylesheet" href="../public/css/styles.css">
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        .modal { display: none; }
        .modal.active { display: flex; }
    </style>
</head>
<body class="antialiased">
    <div class="min-h-screen relative flex items-center justify-center p-4">
        <!-- Dynamic Background -->
        <div id="bg-container" class="absolute inset-0 bg-cover bg-center transition-all duration-700" style="background-image: url('https://images.unsplash.com/photo-1762625570087-6d98fca29531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920');">
            <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
        </div>

        <!-- Login Card -->
        <div class="relative z-10 w-full max-w-md">
            <div class="bg-white rounded-2xl shadow-2xl p-8">
                <!-- Logo and Title -->
                <div class="text-center mb-8">
                    <div class="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span class="text-white text-2xl font-bold">PAS</span>
                    </div>
                    <h1 class="text-2xl font-bold text-gray-900">Torre Argentica </h1>
                    <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold mt-2">
                        Sistema de Gestión Integral v2.0
                    </span>
                </div>

                <!-- Role Selector -->
                <div class="mb-6">
                    <label class="block text-sm font-medium text-gray-700 mb-3">
                        Selecciona tu rol
                    </label>
                    <div class="grid grid-cols-2 gap-3" id="role-selector">
                        <button type="button" data-role="paciente" data-bg="https://images.unsplash.com/photo-1758654860024-9e352f70d1f9" class="role-btn p-4 rounded-lg border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow transition-all" data-color="bg-green-500">
                            <div class="font-medium text-sm">Paciente</div>
                        </button>
                        <button type="button" data-role="medico" data-bg="https://images.unsplash.com/photo-1758691463198-dc663b8a64e4" class="role-btn p-4 rounded-lg border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow transition-all" data-color="bg-blue-500">
                            <div class="font-medium text-sm">Médico</div>
                        </button>
                        <button type="button" data-role="recepcionista" data-bg="https://images.unsplash.com/photo-1762625570087-6d98fca29531" class="role-btn p-4 rounded-lg border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow transition-all" data-color="bg-purple-500">
                            <div class="font-medium text-sm">Recepcionista</div>
                        </button>
                        <button type="button" data-role="admin" data-bg="https://images.unsplash.com/photo-1756536800893-b2b5b9db1b83" class="role-btn p-4 rounded-lg border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow transition-all" data-color="bg-red-500">
                            <div class="font-medium text-sm">Administrador</div>
                        </button>
                    </div>
                </div>

                <!-- Login Form -->
                <form method="POST" class="space-y-4">
                    <input type="hidden" name="action" value="login">
                    <input type="hidden" name="role" id="selected-role" value="">
                    
                    <div>
                        <label for="username" class="text-sm font-medium leading-none">Usuario</label>
                        <input id="username" name="username" type="text" placeholder="Ingresa tu usuario" required class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                    </div>

                    <div>
                        <div class="flex items-center justify-between">
                            <label for="password" class="text-sm font-medium leading-none">Contraseña</label>
                            <button type="button" onclick="openModal('recover-modal')" class="text-xs text-blue-600 hover:text-blue-800">
                                ¿Olvidaste tu contraseña?
                            </button>
                        </div>
                        <input id="password" name="password" type="password" placeholder="••••••••" required class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                    </div>

                    <?php if (isset($error)): ?>
                        <div class="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2 text-red-700">
                            <i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0"></i>
                            <span class="text-sm"><?php echo htmlspecialchars($error); ?></span>
                        </div>
                    <?php endif; ?>

                    <button type="submit" id="submit-btn" disabled class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-slate-50 hover:bg-slate-900/90 h-10 px-4 py-2 w-full">
                        Iniciar Sesión
                    </button>
                </form>

                <!-- Footer Actions -->
                <div class="mt-8 pt-6 border-t border-gray-100 flex flex-col gap-4">
                    <button type="button" onclick="openModal('register-modal')" class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full gap-2">
                        <i data-lucide="user-plus" class="w-4 h-4"></i>
                        Crear una cuenta nueva
                    </button>
                    
                    <div class="flex justify-center gap-6 text-sm">
                        <button type="button" onclick="openModal('recover-modal')" class="text-gray-500 hover:text-blue-600 flex items-center gap-1 transition-colors">
                            <i data-lucide="mail" class="w-4 h-4"></i> Recuperar acceso
                        </button>
                        <button type="button" onclick="openModal('help-modal')" class="text-gray-500 hover:text-blue-600 flex items-center gap-1 transition-colors">
                            <i data-lucide="help-circle" class="w-4 h-4"></i> Ayuda general
                        </button>
                    </div>
                    
                    <p class="text-center text-xs text-gray-400 mt-2">
                        Al iniciar sesión aceptas nuestros Términos de Servicio y Políticas de Privacidad.
                    </p>
                </div>
            </div>
        </div>

        <!-- Modals -->
        
        <!-- Recover Password Modal -->
        <div id="recover-modal" class="modal fixed inset-0 z-50 items-center justify-center">
            <div class="absolute inset-0 bg-black/50" onclick="closeModal('recover-modal')"></div>
            <div class="bg-white rounded-lg p-6 w-full max-w-sm relative z-10 shadow-lg">
                <h2 class="text-lg font-semibold leading-none tracking-tight mb-2">Recuperar Contraseña</h2>
                <p class="text-sm text-muted-foreground mb-4">Ingresa tu correo electrónico y te enviaremos las instrucciones.</p>
                
                <div id="recover-success" class="hidden p-4 bg-green-50 text-green-800 rounded-lg gap-3 text-sm items-start mb-4">
                    <i data-lucide="check-circle-2" class="w-5 h-5 text-green-600 shrink-0"></i>
                    <p>Enlace enviado exitosamente.</p>
                </div>

                <form id="recover-form" onsubmit="event.preventDefault(); showSuccess('recover-success');" class="space-y-4">
                    <div>
                        <label class="text-sm font-medium">Correo Electrónico</label>
                        <input type="email" placeholder="ejemplo@correo.com" required class="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm mt-1" />
                    </div>
                    <button type="submit" class="w-full bg-blue-600 text-white rounded-md h-10 font-medium hover:bg-blue-700">Enviar Enlace</button>
                </form>
            </div>
        </div>

        <!-- Help Modal -->
        <div id="help-modal" class="modal fixed inset-0 z-50 items-center justify-center">
            <div class="absolute inset-0 bg-black/50" onclick="closeModal('help-modal')"></div>
            <div class="bg-white rounded-lg p-6 w-full max-w-md relative z-10 shadow-lg">
                <h2 class="text-lg font-semibold leading-none tracking-tight mb-2">Centro de Ayuda - Acceso</h2>
                <div class="space-y-3 mt-4">
                    <div class="p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer" onclick="closeModal('help-modal'); openModal('recover-modal');">
                        <p class="font-semibold text-sm text-slate-800">Olvidé mi contraseña o usuario</p>
                    </div>
                    <div class="p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer" onclick="closeModal('help-modal'); openModal('register-modal');">
                        <p class="font-semibold text-sm text-slate-800">No tengo una cuenta de Paciente</p>
                    </div>
                    <div class="p-4 border rounded-lg bg-blue-50 border-blue-100">
                        <p class="font-semibold text-sm text-blue-900">Soporte para Médicos y Empleados</p>
                        <p class="text-xs text-blue-700 mt-1">Comunícate directamente a TI a la extensión <b>#4050</b>.</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Register Modal -->
        <div id="register-modal" class="modal fixed inset-0 z-50 items-center justify-center">
            <div class="absolute inset-0 bg-black/50" onclick="closeModal('register-modal')"></div>
            <div class="bg-white rounded-lg p-6 w-full max-w-md relative z-10 shadow-lg">
                <h2 class="text-lg font-semibold leading-none tracking-tight mb-2">Crear Cuenta de Paciente</h2>
                
                <div id="register-success" class="hidden p-4 bg-green-50 text-green-800 rounded-lg gap-3 text-sm items-start mb-4">
                    <i data-lucide="check-circle-2" class="w-5 h-5 text-green-600 shrink-0"></i>
                    <p>¡Cuenta creada exitosamente!</p>
                </div>

                <form id="register-form" onsubmit="event.preventDefault(); showSuccess('register-success');" class="space-y-4">
                    <div>
                        <label class="text-sm font-medium">Nombre Completo</label>
                        <input type="text" required class="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm mt-1" />
                    </div>
                    <div>
                        <label class="text-sm font-medium">Correo Electrónico</label>
                        <input type="email" required class="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm mt-1" />
                    </div>
                    <div>
                        <label class="text-sm font-medium">Contraseña</label>
                        <input type="password" required class="flex h-10 w-full rounded-md border border-input px-3 py-2 text-sm mt-1" />
                    </div>
                    <button type="submit" class="w-full bg-green-600 text-white rounded-md h-10 font-medium hover:bg-green-700">Registrarme</button>
                </form>
            </div>
        </div>

    </div>

    <!-- Scripts -->
    <script>
        lucide.createIcons();

        // Role Selection Logic
        const roleBtns = document.querySelectorAll('.role-btn');
        const roleInput = document.getElementById('selected-role');
        const submitBtn = document.getElementById('submit-btn');
        const bgContainer = document.getElementById('bg-container');

        roleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Reset styles
                roleBtns.forEach(b => {
                    b.className = 'role-btn p-4 rounded-lg border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow transition-all';
                });
                
                // Set active styles
                const activeColor = btn.getAttribute('data-color');
                btn.className = `role-btn p-4 rounded-lg border-2 transition-all ${activeColor} border-transparent text-white shadow-lg scale-105`;
                
                // Update hidden input
                roleInput.value = btn.getAttribute('data-role');
                submitBtn.disabled = false;

                // Update Background
                const bgUrl = btn.getAttribute('data-bg');
                bgContainer.style.backgroundImage = `url('${bgUrl}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`;
            });
        });

        // Modals Logic
        function openModal(id) {
            document.getElementById(id).classList.add('active');
        }
        function closeModal(id) {
            document.getElementById(id).classList.remove('active');
            // Hide success messages when closing
            const successMsg = document.getElementById(id.replace('-modal', '-success'));
            if(successMsg) {
                successMsg.classList.add('hidden');
                successMsg.classList.remove('flex');
            }
        }
        function showSuccess(id) {
            const el = document.getElementById(id);
            el.classList.remove('hidden');
            el.classList.add('flex');
            // Hide form
            const form = document.getElementById(id.replace('-success', '-form'));
            if(form) form.style.display = 'none';
        }
    </script>
</body>
</html>

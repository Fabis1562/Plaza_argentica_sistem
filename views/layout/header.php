<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Torre Argentica - Sistema de Gestión Integral</title>
    <!-- CSS de Tailwind (Generado localmente) -->
    <link rel="stylesheet" href="../public/css/styles.css">
    <!-- Iconos de Lucide (usando CDN para JS ya que no estamos en React) -->
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="bg-gray-50 text-slate-900 antialiased">
    <div class="flex h-screen bg-gray-50">
        <?php include 'sidebar.php'; ?>
        
        <main class="flex-1 overflow-y-auto">
            <!-- El contenido de cada página irá aquí -->

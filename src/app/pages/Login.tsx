import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { AlertCircle, HelpCircle, Mail, UserPlus, CheckCircle2 } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../components/ui/input-otp';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';

const roleBackgrounds = {
  paciente: 'https://images.unsplash.com/photo-1758654860024-9e352f70d1f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
  medico: 'https://images.unsplash.com/photo-1758691463198-dc663b8a64e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
  recepcionista: 'https://images.unsplash.com/photo-1762625570087-6d98fca29531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
  admin: 'https://images.unsplash.com/photo-1756536800893-b2b5b9db1b83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
};

const roleInfo = {
  paciente: { color: 'bg-green-500', name: 'Paciente' },
  medico: { color: 'bg-blue-500', name: 'Médico' },
  recepcionista: { color: 'bg-purple-500', name: 'Recepcionista' },
  admin: { color: 'bg-red-500', name: 'Administrador' },
};

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  // Modal States
  const [showRecoverModal, setShowRecoverModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  
  // Generic Success State for Modals
  const [successMessage, setSuccessMessage] = useState('');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setShowTwoFactor(false);
    setTwoFactorCode('');
    setError('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedRole) {
      setError('Por favor selecciona un rol');
      return;
    }

    // Check if role needs 2FA
    if ((selectedRole === 'admin' || selectedRole === 'medico') && !showTwoFactor) {
      setShowTwoFactor(true);
      return;
    }

    const success = await login(username, password, selectedRole, twoFactorCode || undefined);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Credenciales inválidas o código 2FA incorrecto');
    }
  };

  const handleRecoverPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('Si el correo existe en nuestra base de datos, recibirás un enlace para restablecer tu contraseña en los próximos minutos.');
    setTimeout(() => {
      setSuccessMessage('');
      setShowRecoverModal(false);
    }, 4000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('¡Cuenta creada exitosamente! Hemos enviado un correo de confirmación. Por favor, verifica tu bandeja de entrada o inicia sesión.');
    setTimeout(() => {
      setSuccessMessage('');
      setShowRegisterModal(false);
    }, 4000);
  };

  const backgroundImage = selectedRole ? roleBackgrounds[selectedRole] : roleBackgrounds.recepcionista;

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Dynamic Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl font-bold">PAS</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Torre Argentica </h1>
            <Badge variant="outline" className="mt-2">
              Sistema de Gestión Integral v2.0
            </Badge>
          </div>

          {/* Role Selector */}
          <div className="mb-6">
            <Label className="block text-sm font-medium text-gray-700 mb-3">
              Selecciona tu rol
            </Label>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(roleInfo) as UserRole[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSelect(role)}
                  className={`p-4 rounded-lg border-2 transition-all ${selectedRole === role
                    ? `${roleInfo[role].color} border-transparent text-white shadow-lg scale-105`
                    : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:shadow'
                    }`}
                >
                  <div className="font-medium text-sm">{roleInfo[role].name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="username">Usuario</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingresa tu usuario"
                required
                className="mt-1"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Contraseña</Label>
                <button 
                  type="button" 
                  onClick={() => setShowRecoverModal(true)}
                  className="text-xs text-blue-600 hover:text-blue-800"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="mt-1"
              />
            </div>

            {/* 2FA Input */}
            {showTwoFactor && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Código de Autenticación 2FA
                </Label>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={6}
                    value={twoFactorCode}
                    onChange={setTwoFactorCode}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <p className="text-xs text-gray-600 mt-2 text-center">
                  Ingresa el código de tu aplicación de autenticación
                </p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2 text-red-700">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={!selectedRole}
            >
              {showTwoFactor ? 'Verificar y Acceder' : 'Iniciar Sesión'}
            </Button>
          </form>

          {/* Footer Actions */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col gap-4">
            <Button variant="outline" className="w-full flex items-center justify-center gap-2" onClick={() => setShowRegisterModal(true)}>
              <UserPlus className="w-4 h-4" />
              Crear una cuenta nueva
            </Button>
            
            <div className="flex justify-center gap-6 text-sm">
              <button onClick={() => setShowRecoverModal(true)} className="text-gray-500 hover:text-blue-600 flex items-center gap-1 transition-colors">
                <Mail className="w-4 h-4" />
                Recuperar acceso
              </button>
              <button onClick={() => setShowHelpModal(true)} className="text-gray-500 hover:text-blue-600 flex items-center gap-1 transition-colors">
                <HelpCircle className="w-4 h-4" />
                Ayuda general
              </button>
            </div>
            
            <p className="text-center text-xs text-gray-400 mt-2">
              Al iniciar sesión aceptas nuestros Términos de Servicio y Políticas de Privacidad.
            </p>
          </div>
        </div>
      </div>

      {/* --- MODALS --- */}

      {/* 1. Modal Recuperar Contraseña */}
      <Dialog open={showRecoverModal} onOpenChange={(open) => { setShowRecoverModal(open); setSuccessMessage(''); }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Recuperar Contraseña</DialogTitle>
            <DialogDescription>
              Ingresa tu correo electrónico y te enviaremos las instrucciones para restablecer tu contraseña.
            </DialogDescription>
          </DialogHeader>
          {successMessage ? (
            <div className="p-4 bg-green-50 text-green-800 rounded-lg flex gap-3 text-sm items-start">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <p>{successMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleRecoverPassword} className="space-y-4">
              <div>
                <Label htmlFor="recover-email">Correo Electrónico</Label>
                <Input id="recover-email" type="email" placeholder="ejemplo@correo.com" required className="mt-1" />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Enviar Enlace</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* 2. Modal Ayuda */}
      <Dialog open={showHelpModal} onOpenChange={setShowHelpModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Centro de Ayuda - Acceso</DialogTitle>
            <DialogDescription>
              ¿Tienes problemas para iniciar sesión? Selecciona una de las opciones:
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            <div className="p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer" onClick={() => { setShowHelpModal(false); setShowRecoverModal(true); }}>
              <p className="font-semibold text-sm text-slate-800">Olvidé mi contraseña o usuario</p>
              <p className="text-xs text-slate-500 mt-1">Sigue el proceso de recuperación mediante tu correo electrónico asociado a la cuenta.</p>
            </div>
            <div className="p-4 border rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer" onClick={() => { setShowHelpModal(false); setShowRegisterModal(true); }}>
              <p className="font-semibold text-sm text-slate-800">No tengo una cuenta de Paciente</p>
              <p className="text-xs text-slate-500 mt-1">Si eres nuevo en la clínica, puedes crear tu cuenta desde esta misma pantalla fácilmente.</p>
            </div>
            <div className="p-4 border rounded-lg bg-blue-50 border-blue-100">
              <p className="font-semibold text-sm text-blue-900">Soporte para Médicos y Empleados</p>
              <p className="text-xs text-blue-700 mt-1">Comunícate directamente a TI a la extensión <b>#4050</b> o escribe a <b>soporte@torreargentica.com</b>.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 3. Modal Crear Cuenta */}
      <Dialog open={showRegisterModal} onOpenChange={(open) => { setShowRegisterModal(open); setSuccessMessage(''); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Crear Cuenta de Paciente</DialogTitle>
            <DialogDescription>
              Completa tus datos para registrarte en el portal de pacientes y comenzar a agendar tus citas.
            </DialogDescription>
          </DialogHeader>
          {successMessage ? (
            <div className="p-4 bg-green-50 text-green-800 rounded-lg flex gap-3 text-sm items-start">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <p>{successMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <Label htmlFor="reg-name">Nombre Completo</Label>
                <Input id="reg-name" type="text" placeholder="Ej: Juan Pérez" required className="mt-1" />
              </div>
              <div>
                <Label htmlFor="reg-email">Correo Electrónico</Label>
                <Input id="reg-email" type="email" placeholder="ejemplo@correo.com" required className="mt-1" />
              </div>
              <div>
                <Label htmlFor="reg-password">Contraseña</Label>
                <Input id="reg-password" type="password" placeholder="Mínimo 8 caracteres" required className="mt-1" />
              </div>
              <p className="text-xs text-slate-500">
                Al crear tu cuenta confirmas que eres paciente y aceptas compartir tus datos para tu expediente médico electrónico.
              </p>
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">Registrarme</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

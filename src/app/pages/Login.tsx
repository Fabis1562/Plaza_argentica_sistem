import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { AlertCircle, HelpCircle, Mail } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../components/ui/input-otp';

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
            <h1 className="text-2xl font-bold text-gray-900">Plaza Argentina Salud</h1>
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
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedRole === role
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
              <Label htmlFor="password">Contraseña</Label>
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

          {/* Footer Links */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex justify-center gap-6 text-sm">
              <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <Mail className="w-4 h-4" />
                Recuperar contraseña
              </button>
              <button className="text-gray-600 hover:text-gray-700 flex items-center gap-1">
                <HelpCircle className="w-4 h-4" />
                Ayuda
              </button>
            </div>
            <p className="text-center text-xs text-gray-500 mt-4">
              ¿Necesitas asistencia? Contacta al administrador
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

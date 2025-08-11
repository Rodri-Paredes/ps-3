import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  User, 
  Mail, 
  Calendar, 
  Shield, 
  Star,
  Activity,
  Settings,
  Bell
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const currentDate = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-white">Panel de Control</h1>
                <p className="text-sm text-gray-300">{currentDate}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-300"
            >
              <LogOut className="h-5 w-5 mr-2" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 mb-8">
          <div className="flex items-center mb-6">
            <div className="h-16 w-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-white" />
            </div>
            <div className="ml-6">
              <h2 className="text-3xl font-bold text-white">
                ¡Bienvenido, {currentUser?.displayName || 'Usuario'}!
              </h2>
              <p className="text-lg text-gray-300 mt-2">
                Has iniciado sesión exitosamente en tu panel de control
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center mb-2">
                <Mail className="h-5 w-5 text-blue-400 mr-2" />
                <span className="text-sm font-medium text-gray-300">Email</span>
              </div>
              <p className="text-white font-semibold">{currentUser?.email}</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center mb-2">
                <Calendar className="h-5 w-5 text-green-400 mr-2" />
                <span className="text-sm font-medium text-gray-300">Última conexión</span>
              </div>
              <p className="text-white font-semibold">Ahora mismo</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">Sesiones Activas</p>
                <p className="text-2xl font-bold text-white">1</p>
              </div>
              <div className="h-12 w-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Activity className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">Estado</p>
                <p className="text-2xl font-bold text-green-400">Activo</p>
              </div>
              <div className="h-12 w-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">Notificaciones</p>
                <p className="text-2xl font-bold text-white">3</p>
              </div>
              <div className="h-12 w-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Bell className="h-6 w-6 text-yellow-400" />
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">Configuración</p>
                <p className="text-2xl font-bold text-white">100%</p>
              </div>
              <div className="h-12 w-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Settings className="h-6 w-6 text-purple-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">Acciones Rápidas</h3>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors duration-300">
                <div className="flex items-center">
                  <Settings className="h-5 w-5 text-blue-400 mr-3" />
                  <span className="text-white">Configurar Perfil</span>
                </div>
                <span className="text-gray-400">→</span>
              </button>
              
              <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors duration-300">
                <div className="flex items-center">
                  <Bell className="h-5 w-5 text-yellow-400 mr-3" />
                  <span className="text-white">Ver Notificaciones</span>
                </div>
                <span className="text-gray-400">→</span>
              </button>

              <button className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors duration-300">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-purple-400 mr-3" />
                  <span className="text-white">Favoritos</span>
                </div>
                <span className="text-gray-400">→</span>
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">Información del Sistema</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                <span className="text-gray-300">Versión de la App</span>
                <span className="text-white font-semibold">1.0.0</span>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                <span className="text-gray-300">Framework</span>
                <span className="text-white font-semibold">React + Vite</span>
              </div>

              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                <span className="text-gray-300">Autenticación</span>
                <span className="text-green-400 font-semibold">Firebase Auth</span>
              </div>

              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                <span className="text-gray-300">Estado</span>
                <span className="text-green-400 font-semibold">✓ Conectado</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
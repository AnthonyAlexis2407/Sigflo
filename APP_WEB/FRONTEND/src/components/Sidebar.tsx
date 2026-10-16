import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { analiticaService } from '../services/analiticaService';
import { operacionesService } from '../services/operacionesService';
import { 
  Map, 
  AlertTriangle, 
  Wrench, 
  ClipboardList, 
  Bus, 
  Cpu, 
  LineChart, 
  Users, 
  ShieldCheck,
  LogOut,
  BusFront,
  PauseCircle,
  Route as RouteIcon,
  Layers,
  X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const { workspaceId } = useParams();

  const [unseenAlertsCount, setUnseenAlertsCount] = useState(0);
  const [unseenStopsCount, setUnseenStopsCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    
    const fetchCounts = async () => {
      try {
        const [alertas, paradas] = await Promise.all([
          analiticaService.getAlertas(),
          operacionesService.getParadas({ estado: 'Pendiente' })
        ]);
        
        const activeAlerts = alertas.filter(a => a.estado === 'ACTIVA').length;
        const pendingStops = paradas.filter(p => p.estado_validacion === 'Pendiente').length;
        
        setUnseenAlertsCount(activeAlerts);
        setUnseenStopsCount(pendingStops);
      } catch (err) {
        console.error("Error fetching notification counts", err);
      }
    };

    fetchCounts();
    const interval = setInterval(fetchCounts, 30000); // 30s polling
    return () => clearInterval(interval);
  }, [user]);

  const displayName = user ? `${user.nombre} ${user.apellido}`.trim() || user.email : 'Rosa Quispe';
  const displayRole = user?.rol || 'Coord. Operaciones';
  const initials = user && user.nombre && user.apellido 
    ? `${user.nombre[0]}${user.apellido[0]}`.toUpperCase()
    : 'RQ';

  const linkClass = ({ isActive }: { isActive: boolean }) => 
    `px-4 py-2 cursor-pointer flex justify-between items-center text-gray-300 transition-colors ${
      isActive ? 'bg-gray-800 border-l-4 border-blue-500 text-white font-medium' : 'hover:bg-gray-800 hover:text-white border-l-4 border-transparent'
    }`;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavClick = () => {
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'active' : ''} lg:hidden`}
        onClick={onClose}
      />

      <aside className={`
        fixed lg:relative z-40
        w-64 bg-[#1E293B] text-white flex flex-col h-screen shrink-0 shadow-2xl
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo Area */}
        <div className="flex items-center p-4 border-b border-gray-700">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-blue-500/20">
            <BusFront className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold tracking-wider">SIGFLO</h1>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Flota Interprovincial</p>
          </div>
          {/* Mobile close button */}
          <button 
            onClick={onClose}
            className="lg:hidden p-1 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 space-y-8 custom-scrollbar">
          
          {/* Seccion Operacion */}
          <div>
            <p className="px-4 text-[10px] font-bold text-gray-500 tracking-widest mb-3 uppercase">Operación</p>
            <ul className="space-y-1">
              <li>
                <NavLink to={`/${workspaceId}/dashboard`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><Map className="w-4 h-4 mr-3 opacity-80" /><span>Centro de Control</span></div>
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/analitica/alertas`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><AlertTriangle className="w-4 h-4 mr-3 text-red-400 opacity-80" /><span>Alertas predictivas</span></div>
                  {unseenAlertsCount > 0 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold py-0.5 px-2 rounded-full">{unseenAlertsCount}</span>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/operaciones/paradas`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><PauseCircle className="w-4 h-4 mr-3 text-red-400 opacity-80" /><span>Paradas no planificadas</span></div>
                  {unseenStopsCount > 0 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold py-0.5 px-2 rounded-full">{unseenStopsCount}</span>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/mantenimiento/auxilio`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><Wrench className="w-4 h-4 mr-3 opacity-80" /><span>Auxilio mecánico</span></div>
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/mantenimiento/ordenes`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><ClipboardList className="w-4 h-4 mr-3 opacity-80" /><span>Órdenes de trabajo</span></div>
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Seccion Activos */}
          <div>
            <p className="px-4 text-[10px] font-bold text-gray-500 tracking-widest mb-3 uppercase">Activos</p>
            <ul className="space-y-1">
              <li>
                <NavLink to={`/${workspaceId}/flota/unidades`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><Bus className="w-4 h-4 mr-3 opacity-80" /><span>Flota vehicular</span></div>
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/dispositivos/iot`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><Cpu className="w-4 h-4 mr-3 opacity-80" /><span>Dispositivos IoT</span></div>
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/operaciones/rutas`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><RouteIcon className="w-4 h-4 mr-3 opacity-80" /><span>Rutas y geocercas</span></div>
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Seccion Analisis y control */}
          <div>
            <p className="px-4 text-[10px] font-bold text-gray-500 tracking-widest mb-3 uppercase">Análisis y Control</p>
            <ul className="space-y-1">
              <li>
                <NavLink to={`/${workspaceId}/analitica/indicadores`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><LineChart className="w-4 h-4 mr-3 opacity-80" /><span>Indicadores (KPIs)</span></div>
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/analitica/modelos`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><Layers className="w-4 h-4 mr-3 opacity-80" /><span>Modelos predictivos</span></div>
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/configuracion/usuarios`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><Users className="w-4 h-4 mr-3 opacity-80" /><span>Usuarios y roles</span></div>
                </NavLink>
              </li>
              <li>
                <NavLink to={`/${workspaceId}/configuracion/auditoria`} className={linkClass} onClick={handleNavClick}>
                  <div className="flex items-center"><ShieldCheck className="w-4 h-4 mr-3 opacity-80" /><span>Auditoría y exportación</span></div>
                </NavLink>
              </li>
            </ul>
          </div>

        </nav>

        {/* User Profile */}
        <div 
          onClick={handleLogout}
          className="p-4 bg-gray-900 flex items-center justify-between cursor-pointer hover:bg-gray-800 transition-colors border-t border-gray-800"
          title="Haga clic para cerrar sesión"
        >
          <div className="flex items-center truncate mr-2">
            <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold mr-3 text-sm shadow-md">
              {initials}
            </div>
            <div className="truncate">
              <p className="text-sm font-bold text-white truncate">{displayName}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide truncate">{displayRole}</p>
            </div>
          </div>
          <LogOut className="w-5 h-5 text-gray-500 hover:text-red-400 transition-colors shrink-0" />
        </div>
      </aside>
    </>
  );
}

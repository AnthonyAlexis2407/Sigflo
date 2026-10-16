import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Login from './pages/Login'
import CentroControl from './pages/CentroControl'
import FlotaVehicular from './pages/FlotaVehicular'
import ParadasNoPlanificadas from './pages/ParadasNoPlanificadas'
import OrdenesTrabajo from './pages/OrdenesTrabajo'
import KPIs from './pages/IndicadoresKPIs'
import AlertasPredictivas from './pages/AlertasPredictivas'
import AuxilioMecanico from './pages/AuxilioMecanico'
import DispositivosIoT from './pages/DispositivosIoT'
import RutasGeocercas from './pages/RutasYGeocercas'
import UsuariosRoles from './pages/UsuariosYRoles'
import Auditoria from './pages/AuditoriaYExportacion'
import ModelosPredictivos from './pages/ModelosPredictivos'
import EditarUnidad from './pages/EditarUnidad'
import { AuthProvider, useAuth } from './context/AuthContext'

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
            {/* Dashboard */}
            <Route path="/:workspaceId/dashboard" element={<CentroControl />} />
            
            {/* Operaciones */}
            <Route path="/:workspaceId/operaciones/rutas" element={<RutasGeocercas />} />
            <Route path="/:workspaceId/operaciones/paradas" element={<ParadasNoPlanificadas />} />
            
            {/* Flota */}
            <Route path="/:workspaceId/flota/unidades" element={<FlotaVehicular />} />
            <Route path="/:workspaceId/flota/unidades/nueva" element={<EditarUnidad />} />
            <Route path="/:workspaceId/flota/unidades/:placa/editar" element={<EditarUnidad />} />
            
            {/* IoT */}
            <Route path="/:workspaceId/dispositivos/iot" element={<DispositivosIoT />} />
            
            {/* Mantenimiento */}
            <Route path="/:workspaceId/mantenimiento/auxilio" element={<AuxilioMecanico />} />
            <Route path="/:workspaceId/mantenimiento/ordenes" element={<OrdenesTrabajo />} />
            
            {/* Analítica */}
            <Route path="/:workspaceId/analitica/indicadores" element={<KPIs />} />
            <Route path="/:workspaceId/analitica/alertas" element={<AlertasPredictivas />} />
            <Route path="/:workspaceId/analitica/modelos" element={<ModelosPredictivos />} />
            
            {/* Configuración */}
            <Route path="/:workspaceId/configuracion/usuarios" element={<UsuariosRoles />} />
            <Route path="/:workspaceId/configuracion/auditoria" element={<Auditoria />} />

            {/* Rutas directas y alias amigables */}
            <Route path="/dashboard" element={<Navigate to="/sigflo/dashboard" replace />} />
            <Route path="/operaciones/rutas" element={<Navigate to="/sigflo/operaciones/rutas" replace />} />
            <Route path="/operaciones/paradas" element={<Navigate to="/sigflo/operaciones/paradas" replace />} />
            <Route path="/flota/unidades" element={<Navigate to="/sigflo/flota/unidades" replace />} />
            <Route path="/flota/unidades/nueva" element={<Navigate to="/sigflo/flota/unidades/nueva" replace />} />
            <Route path="/dispositivos/iot" element={<Navigate to="/sigflo/dispositivos/iot" replace />} />
            <Route path="/mantenimiento/auxilio" element={<Navigate to="/sigflo/mantenimiento/auxilio" replace />} />
            <Route path="/mantenimiento/ordenes" element={<Navigate to="/sigflo/mantenimiento/ordenes" replace />} />
            <Route path="/analitica/indicadores" element={<Navigate to="/sigflo/analitica/indicadores" replace />} />
            <Route path="/analitica/alertas" element={<Navigate to="/sigflo/analitica/alertas" replace />} />
            <Route path="/analitica/modelos" element={<Navigate to="/sigflo/analitica/modelos" replace />} />
            <Route path="/configuracion/usuarios" element={<Navigate to="/sigflo/configuracion/usuarios" replace />} />
            <Route path="/configuracion/auditoria" element={<Navigate to="/sigflo/configuracion/auditoria" replace />} />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/sigflo/dashboard" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App


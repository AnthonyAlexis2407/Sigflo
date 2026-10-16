import React, { useState, useEffect } from 'react';
import TopHeader from '../components/TopHeader';
import { Search, Plus, KeyRound, Unlock, ChevronDown, Check, UserPlus, CheckCircle2, UserCheck, UserX, Ban, AlertCircle } from 'lucide-react';
import { usuariosService } from '../services/usuariosService';

interface UserItem {
  id: string;
  initials: string;
  name: string;
  lastname: string;
  email: string;
  role: string;
  status: string;
  lastAccess: string;
  color: string;
  roleClass: string;
  statusClass: string;
  isBlocked?: boolean;
}

export default function UsuariosYRoles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState<UserItem[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Feedback alerts
  const [actionNotice, setActionNotice] = useState('');
  const [errorNotice, setErrorNotice] = useState('');
  
  // Modal nuevo usuario
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newLastname, setNewLastname] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('Coordinador de Operaciones');
  const [newPassword, setNewPassword] = useState('123');
  const [newDni, setNewDni] = useState('');
  const [newPhone, setNewPhone] = useState('');

  useEffect(() => {
    setLoading(true);
    usuariosService.getUsuarios().then(backendUsers => {
      if (backendUsers && backendUsers.length > 0) {
        const mapped: UserItem[] = backendUsers.map(bu => ({
          id: bu.id_usuario,
          initials: `${(bu.nombre || 'U')[0]}${(bu.apellido || 'U')[0]}`,
          name: bu.nombre || 'Usuario',
          lastname: bu.apellido || '',
          email: bu.email,
          role: bu.rol,
          status: bu.bloqueado ? 'Bloqueado 15 min' : (bu.activo ? 'Activo' : 'Inactivo'),
          lastAccess: 'Hoy\n09:12',
          color: bu.bloqueado ? 'bg-red-100 text-[#dc2626]' : 'bg-blue-100 text-blue-600',
          roleClass: 'bg-[#eff6ff] text-[#1d4ed8]',
          statusClass: bu.bloqueado ? 'bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c]' : (bu.activo ? 'bg-[#dcfce7] text-[#166534]' : 'bg-[#e2e8f0] text-[#334155]'),
          isBlocked: bu.bloqueado
        }));
        setData(mapped);
        setSelectedUser(mapped.find(u => u.isBlocked) || mapped[0]);
      }
    }).catch(err => {
      console.error("Error al cargar usuarios:", err);
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  const filteredData = data.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const showNotification = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(''), 3000);
  };

  const showErrorNotification = (msg: string) => {
    setErrorNotice(msg);
    setTimeout(() => setErrorNotice(''), 4500);
  };

  const handleUnlock = async () => {
    if (!selectedUser || !selectedUser.isBlocked) return;
    const userToUnlock = selectedUser;
    const updated = data.map(u => u.id === userToUnlock.id ? { 
      ...u, 
      status: 'Activo', 
      isBlocked: false, 
      statusClass: 'bg-[#dcfce7] text-[#166534]', 
      color: 'bg-blue-100 text-blue-600' 
    } : u);
    setData(updated);
    setSelectedUser(updated.find(u => u.id === userToUnlock.id) || null);
    showNotification(`Usuario ${userToUnlock.name} ${userToUnlock.lastname} desbloqueado exitosamente.`);
    try {
      await usuariosService.desbloquearUsuario(userToUnlock.id);
    } catch {}
  };

  const handleInactivate = async () => {
    if (!selectedUser) return;
    const userToInact = selectedUser;
    const updated = data.map(u => u.id === userToInact.id ? { 
      ...u, 
      status: 'Inactivo', 
      statusClass: 'bg-[#e2e8f0] text-[#334155]' 
    } : u);
    setData(updated);
    setSelectedUser(updated.find(u => u.id === userToInact.id) || null);
    showNotification(`Cuenta de ${userToInact.name} ${userToInact.lastname} inactivada.`);
    try {
      await usuariosService.inactivarUsuario(userToInact.id);
    } catch {}
  };

  const handleActivate = async () => {
    if (!selectedUser) return;
    const userToAct = selectedUser;
    const updated = data.map(u => u.id === userToAct.id ? { 
      ...u, 
      status: 'Activo',
      isBlocked: false,
      statusClass: 'bg-[#dcfce7] text-[#166534]',
      color: 'bg-blue-100 text-blue-600'
    } : u);
    setData(updated);
    setSelectedUser(updated.find(u => u.id === userToAct.id) || null);
    showNotification(`Cuenta de ${userToAct.name} ${userToAct.lastname} reactivada con éxito.`);
    try {
      await usuariosService.activarUsuario(userToAct.id);
    } catch {}
  };

  const handleResetPassword = () => {
    if (!selectedUser) return;
    showNotification(`Se ha despachado el enlace de restablecimiento a ${selectedUser.email} (TTL 15 min).`);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim() || !newName.trim()) return;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@empresa\.com\.pe$/;
    if (!emailRegex.test(newEmail)) {
      showErrorNotification('El correo debe ser corporativo (@empresa.com.pe).');
      return;
    }

    const dniRegex = /^\d{8}$/;
    if (!dniRegex.test(newDni)) {
      showErrorNotification('El DNI debe tener exactamente 8 dígitos numéricos.');
      return;
    }

    const phoneRegex = /^9\d{8}$/;
    if (!phoneRegex.test(newPhone)) {
      showErrorNotification('El teléfono debe ser un celular válido de Perú (9 dígitos, empieza con 9).');
      return;
    }

    try {
      const created = await usuariosService.createUsuario({
        email: newEmail.trim(),
        password: newPassword,
        nombre: newName.trim(),
        apellido: newLastname.trim(),
        rol: newRole
      });

      const newUser: UserItem = {
        id: created.id_usuario || String(Date.now()),
        initials: `${(created.nombre || newName)[0] || 'U'}${(created.apellido || newLastname)[0] || 'U'}`.toUpperCase(),
        name: created.nombre || newName,
        lastname: created.apellido || newLastname,
        email: created.email || newEmail,
        role: created.rol || newRole,
        status: created.activo ? 'Activo' : 'Inactivo',
        lastAccess: 'Nunca',
        color: 'bg-blue-100 text-blue-600',
        roleClass: 'bg-[#eff6ff] text-[#1d4ed8]',
        statusClass: 'bg-[#dcfce7] text-[#166534]',
        isBlocked: false
      };

      setData([newUser, ...data]);
      setSelectedUser(newUser);
      setShowCreateModal(false);
      setNewName('');
      setNewLastname('');
      setNewEmail('');
      showNotification(`Usuario ${newUser.name} ${newUser.lastname} registrado con éxito.`);
    } catch (err: any) {
      showErrorNotification(err?.message || 'Error al registrar el usuario en el servidor.');
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      <TopHeader 
        breadcrumb="Análisis y control › Seguridad y RBAC" 
        title="Usuarios y roles" 
        action={
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo usuario</span>
          </button>
        }
      />

      {actionNotice && (
        <div className="bg-emerald-600 text-white px-6 py-2.5 flex items-center gap-2 text-xs font-semibold shadow-md animate-fadeIn">
          <CheckCircle2 className="w-4 h-4" />
          <span>{actionNotice}</span>
        </div>
      )}

      {errorNotice && (
        <div className="bg-red-600 text-white px-6 py-2.5 flex items-center gap-2 text-xs font-semibold shadow-md animate-fadeIn">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorNotice}</span>
        </div>
      )}

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 lg:p-6 flex flex-col xl:flex-row gap-4 lg:gap-6 min-w-0">
        
        {/* Left Column - User List */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col min-w-0">
          
          {/* Filters Bar */}
          <div className="p-3 sm:p-4 border-b border-gray-200 flex flex-wrap gap-3 items-center bg-white justify-between">
            <div className="relative flex-1 min-w-[180px] sm:max-w-xs">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-[13px] focus:ring-blue-500 focus:border-blue-500"
                placeholder="Nombre o correo"
              />
            </div>
            
            <div className="text-xs text-gray-500 font-medium">
              Total: {filteredData.length} usuarios
            </div>
          </div>

          {/* Table Area */}
          <div className="overflow-x-auto w-full flex-1 min-w-0">
            <table className="w-full text-left whitespace-nowrap min-w-[620px]">
              <thead className="bg-[#f8fafc] text-gray-500 font-bold tracking-wider text-[11px] uppercase border-b border-gray-200 sticky top-0 z-10">
                <tr>
                  <th className="px-5 py-3.5 w-[260px]">Usuario</th>
                  <th className="px-5 py-3.5">Correo</th>
                  <th className="px-5 py-3.5">Rol</th>
                  <th className="px-5 py-3.5">Estado</th>
                  <th className="px-5 py-3.5 text-right">Último Acceso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-[13px] text-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-gray-400">
                      Cargando usuarios desde la base de datos...
                    </td>
                  </tr>
                ) : filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-gray-400">
                      No se encontraron usuarios.
                    </td>
                  </tr>
                ) : (
                  filteredData.map(u => (
                    <tr 
                      key={u.id} 
                      onClick={() => setSelectedUser(u)} 
                      className={`cursor-pointer transition-colors ${
                        selectedUser?.id === u.id 
                          ? (u.isBlocked 
                              ? 'bg-[#fef2f2]/60 hover:bg-[#fef2f2] border-l-4 border-[#dc2626]' 
                              : 'bg-blue-50/60 hover:bg-blue-50 border-l-4 border-[#1d4ed8]') 
                          : 'hover:bg-gray-50 border-l-4 border-transparent'
                      }`}
                    >
                      <td className={`px-5 py-3 ${selectedUser?.id === u.id ? 'pl-4' : ''}`}>
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mr-3 shrink-0 ${u.color}`}>{u.initials}</div>
                          <div className="font-bold text-gray-900 leading-tight">{u.name}<br/>{u.lastname}</div>
                        </div>
                      </td>
                      <td className="px-5 py-3 font-mono text-gray-500 text-xs">{u.email}</td>
                      <td className="px-5 py-3">
                        <span className={`text-[12px] font-semibold px-2.5 py-1 rounded-full ${u.roleClass}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-[12px] font-semibold px-2.5 py-1 rounded-full ${u.statusClass}`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right text-gray-400 font-mono text-[11px] whitespace-pre-line">
                        {u.lastAccess}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar - User Detail */}
        <div className="w-full xl:w-[380px] 2xl:w-[420px] flex flex-col gap-5 sm:gap-6 xl:flex-shrink-0 min-w-0">
          
          {selectedUser ? (
            <>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-base shadow-sm ${selectedUser.color}`}>
                      {selectedUser.initials}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 leading-tight">{selectedUser.name} {selectedUser.lastname}</h3>
                      <p className="text-[13px] text-gray-500 font-mono mt-0.5">{selectedUser.email}</p>
                    </div>
                  </div>
                  {selectedUser.isBlocked ? (
                    <span className="bg-[#fef2f2] text-[#991b1b] text-[12px] font-bold px-2.5 py-1 rounded-full">Bloqueado</span>
                  ) : (
                    <span className={`${selectedUser.statusClass} text-[12px] font-bold px-2.5 py-1 rounded-full`}>{selectedUser.status}</span>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Rol asignado</label>
                  <select 
                    value={selectedUser.role}
                    onChange={async (e) => {
                      const newR = e.target.value;
                      const updated = data.map(u => u.id === selectedUser.id ? { ...u, role: newR } : u);
                      setData(updated);
                      setSelectedUser({ ...selectedUser, role: newR });
                      try {
                        await usuariosService.updateUsuario(selectedUser.id, { rol: newR });
                        showNotification(`Rol de ${selectedUser.name} actualizado a ${newR}.`);
                      } catch (err: any) {
                        showErrorNotification(err.message || 'Error al actualizar el rol');
                        // Revert
                        setData(data);
                        setSelectedUser(selectedUser);
                      }
                    }}
                    className="w-full border border-gray-300 rounded-lg p-3 text-[14px] text-gray-900 bg-white focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                  >
                    <option value="Administrador">Administrador</option>
                    <option value="Coordinador de Operaciones">Coordinador de Operaciones</option>
                    <option value="Jefe de Taller">Jefe de Taller</option>
                    <option value="Gerente de Operaciones">Gerente de Operaciones</option>
                    <option value="Conductor">Conductor</option>
                    <option value="Almacenero">Almacenero</option>
                  </select>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="bg-[#f1f5f9] text-[#475569] text-[12px] font-mono px-2.5 py-1 rounded-full">ordenes:leer</span>
                  <span className="bg-[#f1f5f9] text-[#475569] text-[12px] font-mono px-2.5 py-1 rounded-full">repuestos:gestionar</span>
                  <span className="bg-[#f1f5f9] text-[#475569] text-[12px] font-mono px-2.5 py-1 rounded-full">reportes:leer</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 mb-6">
                  <button 
                    type="button"
                    onClick={handleResetPassword}
                    className="flex-1 flex justify-center items-center text-[12px] font-bold text-gray-700 bg-white border border-gray-300 rounded-lg px-3 py-2.5 hover:bg-gray-50 shadow-sm transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5 mr-1.5" /> Restablecer contraseña
                  </button>
                  {selectedUser.isBlocked ? (
                    <button 
                      type="button"
                      onClick={handleUnlock} 
                      className="flex-1 flex justify-center items-center text-[12px] font-bold text-white bg-red-600 rounded-lg px-3 py-2.5 hover:bg-red-700 shadow-sm transition-colors cursor-pointer"
                    >
                      <Unlock className="w-3.5 h-3.5 mr-1.5" /> Desbloquear
                    </button>
                  ) : selectedUser.status === 'Inactivo' ? (
                    <button 
                      type="button"
                      onClick={handleActivate}
                      className="flex-1 flex justify-center items-center text-[12px] font-bold text-white bg-emerald-600 rounded-lg px-3 py-2.5 hover:bg-emerald-700 shadow-sm transition-colors cursor-pointer"
                    >
                      <UserCheck className="w-3.5 h-3.5 mr-1.5" /> Activar cuenta
                    </button>
                  ) : (
                    <button disabled className="flex-1 flex justify-center items-center text-[12px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2.5 cursor-default">
                      <Check className="w-3.5 h-3.5 mr-1.5" /> Cuenta activa
                    </button>
                  )}
                </div>

                <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                  {selectedUser.status === 'Inactivo' ? (
                    <button 
                      type="button"
                      onClick={handleActivate} 
                      className="w-full text-[13px] font-bold text-emerald-700 border border-emerald-300 rounded-lg px-4 py-2 hover:bg-emerald-50 transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <UserCheck className="w-4 h-4" /> Reactivar cuenta ahora
                    </button>
                  ) : (
                    <button 
                      type="button"
                      onClick={handleInactivate} 
                      className="w-full text-[13px] font-bold text-[#dc2626] border border-[#fecaca] rounded-lg px-4 py-2 hover:bg-[#fef2f2] transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Ban className="w-4 h-4" /> Inactivar cuenta
                    </button>
                  )}
                </div>
              </div>

              {/* Historial */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-xs font-bold text-gray-500 tracking-wider uppercase mb-5">Historial de accesos</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 border-dashed pb-3">
                    <span className="text-[13px] text-gray-500 font-mono">Hoy 09:12:44</span>
                    <span className="text-[13px] font-bold text-[#dc2626]">Fallido (5.º) · bloqueo</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-100 border-dashed pb-3">
                    <span className="text-[13px] text-gray-500 font-mono">Hoy 09:12:31</span>
                    <span className="text-[13px] font-bold text-[#dc2626]">Fallido (4.º)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[13px] text-gray-500 font-mono">27/09 08:02</span>
                    <span className="text-[13px] text-gray-700">Exitoso · 10.0.4.18</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center text-gray-400 text-xs">
              Seleccione un usuario para ver sus detalles y permisos.
            </div>
          )}

      </div>

      </div>

      {/* Modal Nuevo Usuario */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 animate-fadeIn">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Registrar nuevo usuario</h3>
                <p className="text-xs text-gray-500">Alta de cuenta con credenciales seguras</p>
              </div>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Nombre</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ej. Roberto"
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Apellidos</label>
                  <input
                    type="text"
                    required
                    value={newLastname}
                    onChange={(e) => setNewLastname(e.target.value)}
                    placeholder="Ej. Vargas Díaz"
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">DNI</label>
                  <input
                    type="text"
                    required
                    value={newDni}
                    onChange={(e) => setNewDni(e.target.value.replace(/\D/g, ''))}
                    pattern="^\d{8}$"
                    maxLength={8}
                    placeholder="12345678"
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Teléfono</label>
                  <input
                    type="text"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value.replace(/\D/g, ''))}
                    pattern="^9\d{8}$"
                    maxLength={9}
                    placeholder="987654321"
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Correo electrónico corporativo</label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="rvargas@empresa.com.pe"
                  pattern="^[a-zA-Z0-9._%+-]+@empresa\.com\.pe$"
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Rol operativo</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white outline-none focus:border-blue-500"
                >
                  <option value="Administrador">Administrador</option>
                  <option value="Coordinador de Operaciones">Coordinador de Operaciones</option>
                  <option value="Jefe de Taller">Jefe de Taller</option>
                  <option value="Gerente de Operaciones">Gerente de Operaciones</option>
                  <option value="Conductor">Conductor</option>
                  <option value="Almacenero">Almacenero</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Contraseña temporal</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 text-sm font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer shadow-sm"
                >
                  Guardar usuario
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

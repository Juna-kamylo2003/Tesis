import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useUsers } from '../../context/UserContext';
import { eliminarUsuario, actualizarUsuario } from '../../services/usuarioService';
import '../styles/adminUsuarios.css';

// Importa los componentes segmentados
import UsuariosStats from './usuarios/UsuariosStats';
import UsuariosFiltros from './usuarios/UsuariosFiltros';
import UsuariosTabla from './usuarios/UsuariosTabla';
import UsuariosExport from './usuarios/UsuariosExport';
import UsuariosModalDetalles from './usuarios/UsuariosModalDetalles';
import UsuariosModalEditar from './usuarios/UsuariosModalEditar';
import UsuariosPaginacion from './usuarios/UsuariosPaginacion';

// Error Boundary simplificado
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.error('Error capturado:', error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback-simple">
          <h5>⚠️ Error en la interfaz</h5>
          <p>Recarga la página para continuar</p>
          <button onClick={() => window.location.reload()}>🔄 Recargar</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const AdminUsuarios = () => {
  const { usuarios, loading, error, estadisticas, cargarUsuarios } = useUsers();

  // Estados locales solo para UI
  const [modalEditar, setModalEditar] = useState(false);
  const [modalDetalles, setModalDetalles] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [paginaActual, setPaginaActual] = useState(1);
  const token = localStorage.getItem('token');
  const usuariosPorPagina = 10;

  // Estados de filtros
  const [filtros, setFiltros] = useState({
    busqueda: '',
    rol: '',
    fechaDesde: '',
    fechaHasta: '',
    ordenPor: 'nombre',
    direccion: 'asc'
  });

  // Estados de formulario
  const [formEditar, setFormEditar] = useState({
    id: '',
    nombre: '',
    correo: '',
    rol_id: 1
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  // Filtros aplicados
  const usuariosFiltrados = useMemo(() => {
    if (!Array.isArray(usuarios)) return [];
    let resultado = [...usuarios];
    if (filtros.busqueda?.trim()) {
      const busqueda = filtros.busqueda.toLowerCase();
      resultado = resultado.filter(u =>
        u.nombre.toLowerCase().includes(busqueda) ||
        u.correo.toLowerCase().includes(busqueda)
      );
    }
    if (filtros.rol) {
      resultado = resultado.filter(u => u.rol?.nombre === filtros.rol);
    }
    if (filtros.fechaDesde) {
      const fechaDesde = new Date(filtros.fechaDesde);
      resultado = resultado.filter(u => new Date(u.creado_en) >= fechaDesde);
    }
    if (filtros.fechaHasta) {
      const fechaHasta = new Date(filtros.fechaHasta);
      fechaHasta.setHours(23, 59, 59, 999);
      resultado = resultado.filter(u => new Date(u.creado_en) <= fechaHasta);
    }
    resultado.sort((a, b) => {
      let valorA, valorB;
      switch (filtros.ordenPor) {
        case 'rol':
          valorA = a.rol?.nombre || '';
          valorB = b.rol?.nombre || '';
          break;
        case 'creado_en':
          valorA = new Date(a.creado_en).getTime();
          valorB = new Date(b.creado_en).getTime();
          break;
        default:
          valorA = a[filtros.ordenPor] || '';
          valorB = b[filtros.ordenPor] || '';
      }
      if (typeof valorA === 'string') {
        valorA = valorA.toLowerCase();
        valorB = valorB.toLowerCase();
      }
      const comparacion = valorA === valorB ? 0 : valorA > valorB ? 1 : -1;
      return filtros.direccion === 'asc' ? comparacion : -comparacion;
    });
    return resultado;
  }, [usuarios, filtros]);

  // Paginación
  const { usuariosActuales, totalPaginas } = useMemo(() => {
    const total = Math.ceil(usuariosFiltrados.length / usuariosPorPagina);
    const inicio = (paginaActual - 1) * usuariosPorPagina;
    const fin = inicio + usuariosPorPagina;
    return {
      usuariosActuales: usuariosFiltrados.slice(inicio, fin),
      totalPaginas: total
    };
  }, [usuariosFiltrados, paginaActual, usuariosPorPagina]);

  // Handlers
  const handleEliminar = useCallback(async (id, nombre) => {
    if (!window.confirm(`¿Eliminar usuario "${nombre}"?`)) return;
    try {
      await eliminarUsuario(id, token);
      await cargarUsuarios(true);
      alert('Usuario eliminado');
    } catch {
      alert('Error al eliminar usuario');
    }
  }, [token, cargarUsuarios]);

  const handleEditar = useCallback((usuario) => {
    setFormEditar({
      id: usuario.id,
      nombre: usuario.nombre,
      correo: usuario.correo,
      rol_id: usuario.rol_id
    });
    setUsuarioSeleccionado(usuario);
    setModalEditar(true);
  }, []);

  const handleGuardarEdicion = useCallback(async (e) => {
    e.preventDefault();
    try {
      await actualizarUsuario(formEditar.id, formEditar, token);
      await cargarUsuarios(true);
      setModalEditar(false);
      setUsuarioSeleccionado(null);
      alert('Usuario actualizado');
    } catch {
      alert('Error al actualizar');
    }
  }, [formEditar, token, cargarUsuarios]);

  const verDetalles = useCallback((usuario) => {
    setUsuarioSeleccionado(usuario);
    setModalDetalles(true);
  }, []);

  const cerrarModales = useCallback(() => {
    setModalEditar(false);
    setModalDetalles(false);
    setUsuarioSeleccionado(null);
  }, []);

  const exportarCSV = useCallback(() => {
    if (!usuariosFiltrados.length) {
      alert('No hay datos para exportar');
      return;
    }
    const headers = ['ID', 'Nombre', 'Correo', 'Rol', 'Fecha'];
    const csvContent = [
      headers.join(','),
      ...usuariosFiltrados.map(u => [
        u.id,
        `"${u.nombre}"`,
        `"${u.correo}"`,
        `"${u.rol?.nombre || 'N/A'}"`,
        `"${new Date(u.creado_en).toLocaleDateString()}"`
      ].join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `usuarios_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [usuariosFiltrados]);

  const limpiarFiltros = useCallback(() => {
    setFiltros({
      busqueda: '',
      rol: '',
      fechaDesde: '',
      fechaHasta: '',
      ordenPor: 'nombre',
      direccion: 'asc'
    });
    setPaginaActual(1);
  }, []);

  useEffect(() => {
    setPaginaActual(1);
  }, [filtros]);

  return (
    <ErrorBoundary>
      <div className="admin-usuarios-container">
        {/* Header */}
        <div className="usuarios-header">
          <div className="header-info">
            <h4>👥 Gestión de Usuarios</h4>
            <p>Administra todos los usuarios del sistema</p>
          </div>
          <UsuariosStats estadisticas={estadisticas} />
        </div>

        {/* Filtros */}
        <UsuariosFiltros
          filtros={filtros}
          setFiltros={setFiltros}
          limpiarFiltros={limpiarFiltros}
          exportarCSV={exportarCSV}
        />

        {/* Información */}
        <div className="resultados-info">
          <span>
            Mostrando {usuariosActuales.length} de {usuariosFiltrados.length} usuarios
          </span>
        </div>

        {/* Contenido */}
        {loading ? (
          <div className="loading-simple">
            <div className="spinner"></div>
            <span>Cargando usuarios...</span>
          </div>
        ) : error ? (
          <div className="error-simple">
            <span>❌ {error}</span>
            <button onClick={() => cargarUsuarios(true)}>🔄 Reintentar</button>
          </div>
        ) : (
          <>
            <UsuariosTabla
              usuarios={usuariosActuales}
              onVer={verDetalles}
              onEditar={handleEditar}
              onEliminar={handleEliminar}
            />

            {usuariosActuales.length === 0 && (
              <div className="no-data-message">
                <p>📭 No se encontraron usuarios</p>
              </div>
            )}

            {totalPaginas > 1 && (
              <UsuariosPaginacion
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                setPaginaActual={setPaginaActual}
              />
            )}
          </>
        )}

        {/* Modales */}
        {modalEditar && (
          <UsuariosModalEditar
            formEditar={formEditar}
            setFormEditar={setFormEditar}
            onGuardar={handleGuardarEdicion}
            onClose={cerrarModales}
          />
        )}

        {modalDetalles && usuarioSeleccionado && (
          <UsuariosModalDetalles
            usuario={usuarioSeleccionado}
            onClose={cerrarModales}
          />
        )}

        {/* Exportar CSV (botón flotante opcional) */}
        <UsuariosExport usuariosFiltrados={usuariosFiltrados} exportarCSV={exportarCSV} />

        {/* Debug info */}
        <div style={{
          position: 'fixed',
          bottom: '10px',
          right: '10px',
          background: estadisticas.total > 0 ? '#d4edda' : '#f8d7da',
          padding: '8px',
          borderRadius: '4px',
          fontSize: '11px',
          border: '1px solid #ccc',
          maxWidth: '250px'
        }}>
          <strong>🚀 CONTEXT DEBUG:</strong><br />
          Loading: {loading ? 'Si' : 'No'}<br />
          Error: {error || 'Ninguno'}<br />
          Total: {estadisticas.total}<br />
          Admins: {estadisticas.admins}<br />
          Usuarios: {estadisticas.regulares}
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default AdminUsuarios;
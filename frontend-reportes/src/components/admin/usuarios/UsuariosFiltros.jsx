import '../../styles/usuarios/usuariosFiltros.css';

const UsuariosFiltros = ({ filtros, setFiltros, limpiarFiltros, exportarCSV }) => (
  <div className="usuarios-filtros">
    <input
      type="text"
      placeholder="🔍 Buscar..."
      value={filtros.busqueda}
      onChange={e => setFiltros(prev => ({ ...prev, busqueda: e.target.value }))}
      className="busqueda-input"
    />
    <select
      value={filtros.rol}
      onChange={e => setFiltros(prev => ({ ...prev, rol: e.target.value }))}
    >
      <option value="">Todos los roles</option>
      <option value="admin">Administrador</option>
      <option value="usuario">Usuario</option>
    </select>
    <input
      type="date"
      value={filtros.fechaDesde}
      onChange={e => setFiltros(prev => ({ ...prev, fechaDesde: e.target.value }))}
    />
    <input
      type="date"
      value={filtros.fechaHasta}
      onChange={e => setFiltros(prev => ({ ...prev, fechaHasta: e.target.value }))}
    />
    <select
      value={`${filtros.ordenPor}-${filtros.direccion}`}
      onChange={e => {
        const [ordenPor, direccion] = e.target.value.split('-');
        setFiltros(prev => ({ ...prev, ordenPor, direccion }));
      }}
    >
      <option value="nombre-asc">Nombre A-Z</option>
      <option value="nombre-desc">Nombre Z-A</option>
      <option value="creado_en-desc">Más recientes</option>
    </select>
    <button onClick={limpiarFiltros} className="btn-limpiar">🗑️ Limpiar</button>
    <button onClick={exportarCSV} className="btn-exportar">📥 CSV</button>
  </div>
);

export default UsuariosFiltros;
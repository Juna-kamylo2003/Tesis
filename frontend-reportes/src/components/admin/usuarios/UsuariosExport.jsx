import '../../styles/usuarios/usuariosExport.css';

const UsuariosExport = ({ usuariosFiltrados, exportarCSV }) => (
  <button className="btn-exportar" onClick={exportarCSV}>
    📥 Exportar CSV ({usuariosFiltrados.length})
  </button>
);

export default UsuariosExport;
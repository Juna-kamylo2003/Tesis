import '../../styles/usuarios/usuariosPaginacion.css';

const UsuariosPaginacion = ({ paginaActual, totalPaginas, setPaginaActual }) => (
  <div className="paginacion-simple">
    <button 
      onClick={() => setPaginaActual(p => Math.max(1, p - 1))}
      disabled={paginaActual === 1}
    >
      ← Anterior
    </button>
    <span>Página {paginaActual} de {totalPaginas}</span>
    <button 
      onClick={() => setPaginaActual(p => Math.min(totalPaginas, p + 1))}
      disabled={paginaActual === totalPaginas}
    >
      Siguiente →
    </button>
  </div>
);

export default UsuariosPaginacion;
import '../../styles/usuarios/usuariosModalDetalles.css';

const UsuariosModalDetalles = ({ usuario, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-simple" onClick={e => e.stopPropagation()}>
      <h5>Detalles del Usuario</h5>
      <div className="usuario-detalles">
        {/* Foto y datos aquí */}
        <h6>{usuario.nombre}</h6>
        <p>{usuario.correo}</p>
        <p>Rol: {usuario.rol?.nombre}</p>
        <p>Registrado: {new Date(usuario.creado_en).toLocaleDateString()}</p>
      </div>
      <button onClick={onClose}>Cerrar</button>
    </div>
  </div>
);

export default UsuariosModalDetalles;
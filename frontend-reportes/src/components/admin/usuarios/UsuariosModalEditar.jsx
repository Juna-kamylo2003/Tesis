import '../../styles/usuarios/usuariosModalEditar.css';

const UsuariosModalEditar = ({ formEditar, setFormEditar, onGuardar, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-simple" onClick={e => e.stopPropagation()}>
      <h5>Editar Usuario</h5>
      <form onSubmit={onGuardar}>
        <input
          type="text"
          placeholder="Nombre"
          value={formEditar.nombre}
          onChange={e => setFormEditar(prev => ({ ...prev, nombre: e.target.value }))}
          required
        />
        <input
          type="email"
          placeholder="Correo"
          value={formEditar.correo}
          onChange={e => setFormEditar(prev => ({ ...prev, correo: e.target.value }))}
          required
        />
        <select
          value={formEditar.rol_id}
          onChange={e => setFormEditar(prev => ({ ...prev, rol_id: parseInt(e.target.value) }))}
        >
          <option value={1}>Usuario</option>
          <option value={2}>Administrador</option>
        </select>
        <div className="modal-buttons">
          <button type="button" onClick={onClose}>Cancelar</button>
          <button type="submit">Guardar</button>
        </div>
      </form>
    </div>
  </div>
);

export default UsuariosModalEditar;
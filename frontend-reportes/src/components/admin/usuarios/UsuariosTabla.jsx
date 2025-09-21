import '../../styles/usuarios/usuariosTabla.css';

const UsuariosTabla = ({ usuarios, onVer, onEditar, onEliminar }) => (
  <div className="tabla-container">
    <table className="usuarios-tabla">
      <thead>
        <tr>
          <th>ID</th>
          <th>Foto</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Rol</th>
          <th>Fecha</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map(usuario => (
          <tr key={usuario.id}>
            <td>{usuario.id}</td>
            <td>{/* Foto aquí */}</td>
            <td>{usuario.nombre}</td>
            <td>{usuario.correo}</td>
            <td>{usuario.rol?.nombre}</td>
            <td>{new Date(usuario.creado_en).toLocaleDateString()}</td>
            <td>
              <button onClick={() => onVer(usuario)}>👁️</button>
              <button onClick={() => onEditar(usuario)}>✏️</button>
              <button onClick={() => onEliminar(usuario.id, usuario.nombre)}>🗑️</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default UsuariosTabla;
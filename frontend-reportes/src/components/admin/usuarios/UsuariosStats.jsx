import '../../styles/usuarios/usuariosStats.css';

const UsuariosStats = ({ estadisticas }) => (
  <div className="usuarios-stats">
    <div className="stat-card">
      <span className="stat-number">{estadisticas.total}</span>
      <span className="stat-label">Total</span>
    </div>
    <div className="stat-card">
      <span className="stat-number">{estadisticas.admins}</span>
      <span className="stat-label">Admins</span>
    </div>
    <div className="stat-card">
      <span className="stat-number">{estadisticas.regulares}</span>
      <span className="stat-label">Usuarios</span>
    </div>
  </div>
);

export default UsuariosStats;
import Usuario from './Usuario';
import Rol from './Rol';
import Reporte from './Reporte';
import Comentario from './Comentario';
import Reaccion from './Reaccion';
import TipoProblema from './TipoProblema'; 
import Bitacora from './Bitacora';

Bitacora.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Bitacora.belongsTo(Rol, { foreignKey: 'rol_id', as: 'rol' });

Reporte.belongsTo(TipoProblema, { foreignKey: 'tipo_problema_id', as: 'tipoProblema' });
TipoProblema.hasMany(Reporte, { foreignKey: 'tipo_problema_id', as: 'reportes' });

// Usuario y Rol
Usuario.belongsTo(Rol, { foreignKey: 'rol_id', as: 'rol' });

// Usuario y Reporte
Reporte.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario', onDelete: 'CASCADE' });
Usuario.hasMany(Reporte, { foreignKey: 'usuario_id', as: 'reportes', onDelete: 'CASCADE' });

// Usuario y Comentario
Comentario.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario', onDelete: 'CASCADE' });
Usuario.hasMany(Comentario, { foreignKey: 'usuario_id', as: 'comentarios', onDelete: 'CASCADE' });

// Usuario y Reaccion
Reaccion.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario', onDelete: 'CASCADE' });
Usuario.hasMany(Reaccion, { foreignKey: 'usuario_id', as: 'reacciones', onDelete: 'CASCADE' });

// Reporte y Comentario
Comentario.belongsTo(Reporte, { foreignKey: 'reporte_id', as: 'reporte', onDelete: 'CASCADE' });
Reporte.hasMany(Comentario, { foreignKey: 'reporte_id', as: 'comentarios', onDelete: 'CASCADE' });

// Reporte y Reaccion
Reaccion.belongsTo(Reporte, { foreignKey: 'reporte_id', as: 'reporte', onDelete: 'CASCADE' });
Reporte.hasMany(Reaccion, { foreignKey: 'reporte_id', as: 'reacciones', onDelete: 'CASCADE' });

export { Usuario, Rol, Reporte, Comentario, Reaccion };
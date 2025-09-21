import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db/database';

interface BitacoraAttributes {
  id: number;
  usuario_id: number;
  rol_id: number;
  accion: string;
  entidad?: string;
  entidad_id?: number;
  descripcion?: string;
  ip?: string;
  fecha?: Date;
  user_agent?: string;
  session_id?: string;
  info_adicional?: string;
}

interface BitacoraCreationAttributes extends Optional<BitacoraAttributes, 'id' | 'entidad' | 'entidad_id' | 'descripcion' | 'ip' | 'fecha' | 'user_agent' | 'session_id' | 'info_adicional'> {}

class Bitacora extends Model<BitacoraAttributes, BitacoraCreationAttributes> implements BitacoraAttributes {
  public id!: number;
  public usuario_id!: number;
  public rol_id!: number;
  public accion!: string;
  public entidad?: string;
  public entidad_id?: number;
  public descripcion?: string;
  public ip?: string;
  public fecha?: Date;
  public user_agent?: string;
  public session_id?: string;
  public info_adicional?: string;
}

Bitacora.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    rol_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    accion: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    entidad: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    entidad_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    user_agent: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    
    session_id: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    info_adicional: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    ip: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'bitacora',
    timestamps: false,
  }
);


export default Bitacora;
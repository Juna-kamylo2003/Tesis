import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db/database';

interface EstadisticaAttributes {
  id: number;
  fecha: Date;
  tipo_estadistica: 'general' | 'por_tipo' | 'por_usuario';
  tipo_problema_id?: number | null;
  usuario_id?: number | null;
  total: number;
}

interface EstadisticaCreationAttributes extends Optional<EstadisticaAttributes, 'id' | 'tipo_problema_id' | 'usuario_id'> {}

class Estadistica extends Model<EstadisticaAttributes, EstadisticaCreationAttributes> implements EstadisticaAttributes {
  public id!: number;
  public fecha!: Date;
  public tipo_estadistica!: 'general' | 'por_tipo' | 'por_usuario';
  public tipo_problema_id?: number | null;
  public usuario_id?: number | null;
  public total!: number;
}

Estadistica.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    tipo_estadistica: {
      type: DataTypes.ENUM('general', 'por_tipo', 'por_usuario'),
      allowNull: false,
    },
    tipo_problema_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
    },
    total: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'estadisticas',
    timestamps: false,
  }
);

export default Estadistica;
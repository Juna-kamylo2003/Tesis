import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db/database';
import Usuario from './Usuario';
import Reporte from './Reporte';

interface ReaccionAttributes {
  id: number;
  usuario_id: number;
  reporte_id: number;
  tipo: string; // Ej: 'like', 'love', etc.
  fecha?: Date;
}

interface ReaccionCreationAttributes extends Optional<ReaccionAttributes, 'id' | 'fecha'> {}

class Reaccion extends Model<ReaccionAttributes, ReaccionCreationAttributes> implements ReaccionAttributes {
  public id!: number;
  public usuario_id!: number;
  public reporte_id!: number;
  public tipo!: string;
  public fecha?: Date;
}

Reaccion.init(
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
    reporte_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    tipo: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: 'like',
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'reacciones',
    timestamps: false,
  }
);



export default Reaccion;
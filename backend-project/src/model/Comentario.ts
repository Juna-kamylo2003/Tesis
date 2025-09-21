import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db/database';
import Reporte from './Reporte';
import Usuario from './Usuario';

interface ComentarioAttributes {
  id: number;
  contenido: string;
  usuario_id: number;
  reporte_id: number;
  fecha?: Date; // Cambiado de creado_en a fecha
  aprobado?: boolean;
}

interface ComentarioCreationAttributes extends Optional<ComentarioAttributes, 'id' | 'fecha' | 'aprobado'> {}

class Comentario extends Model<ComentarioAttributes, ComentarioCreationAttributes> implements ComentarioAttributes {
  public id!: number;
  public contenido!: string;
  public usuario_id!: number;
  public reporte_id!: number;
  public fecha?: Date;
}

Comentario.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    contenido: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    usuario_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    reporte_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: Reporte,
        key: 'id',
      },
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'comentarios',
    timestamps: false,
  }
);


export default Comentario;
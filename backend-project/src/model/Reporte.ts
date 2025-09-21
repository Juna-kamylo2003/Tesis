import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db/database';
import Usuario from './Usuario';
import TipoProblema from './TipoProblema';

interface ReporteAttributes {
  id: number;
  usuario_id: number;
  tipo_problema_id: number;
  descripcion: string;
  ubicacion: string;
  latitud?: number;
  longitud?: number;
  foto?: string;
  fecha_reporte?: Date;
  estado: string; // <--- NUEVO CAMPO
}

interface ReporteCreationAttributes extends Optional<ReporteAttributes, 'id' | 'latitud' | 'longitud' | 'foto' | 'fecha_reporte' | 'estado'> {}

class Reporte extends Model<ReporteAttributes, ReporteCreationAttributes> implements ReporteAttributes {
  public id!: number;
  public usuario_id!: number;
  public tipo_problema_id!: number;
  public descripcion!: string;
  public ubicacion!: string;
  public latitud?: number;
  public longitud?: number;
  public foto?: string;
  public fecha_reporte?: Date;
  public estado!: string; // <--- NUEVO CAMPO
}

Reporte.init(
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
    tipo_problema_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    ubicacion: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    latitud: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
    },
    longitud: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
    },
    foto: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    fecha_reporte: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
     estado: {
      type: DataTypes.ENUM('pendiente', 'en_proceso', 'resuelto', 'rechazado'),
      allowNull: false,
      defaultValue: 'pendiente',
    },
  },
  {
    sequelize,
    tableName: 'reportes',
    timestamps: false,
  }
);


export default Reporte;

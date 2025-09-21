import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db/database';
import Rol from './Rol';

interface UsuarioAttributes {
  id: number;
  nombre: string;
  foto?: string;
  correo: string;
  contraseña: string;
  rol_id: number;
  creado_en?: Date;
}

interface UsuarioCreationAttributes extends Optional<UsuarioAttributes, 'id' | 'creado_en' | 'foto'> {}

class Usuario extends Model<UsuarioAttributes, UsuarioCreationAttributes> implements UsuarioAttributes {
  public id!: number;
  public nombre!: string;
  public foto?: string;
  public correo!: string;
  public contraseña!: string;
  public rol_id!: number;
  public creado_en?: Date;

  // Agrega esta línea para que TypeScript reconozca la relación:
  public rol?: Rol;
}

Usuario.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    foto: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    correo: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    contraseña: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    rol_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: Rol,
        key: 'id',
      },
    },
    creado_en: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'usuarios',
    timestamps: false,
  }
);



export default Usuario;
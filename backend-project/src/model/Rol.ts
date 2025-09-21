import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db/database';

interface RolAttributes {
  id: number;
  nombre: string;
}

interface RolCreationAttributes extends Optional<RolAttributes, 'id'> {}

class Rol extends Model<RolAttributes, RolCreationAttributes> implements RolAttributes {
  public id!: number;
  public nombre!: string;
}

Rol.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    tableName: 'roles',
    timestamps: false,
  }
);

export default Rol;
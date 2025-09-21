import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../db/database';

interface TipoProblemaAttributes {
  id: number;
  descripcion: string;
}

interface TipoProblemaCreationAttributes extends Optional<TipoProblemaAttributes, 'id'> {}

class TipoProblema extends Model<TipoProblemaAttributes, TipoProblemaCreationAttributes> implements TipoProblemaAttributes {
  public id!: number;
  public descripcion!: string;
}

TipoProblema.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    descripcion: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'tipos_problema',
    timestamps: false,
  }
);

export default TipoProblema;
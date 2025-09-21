import { DataTypes, Model, Optional } from 'sequelize';

export interface BitacoraAttributes {
  id: number;
  action: string;
  userId: number;
  createdAt?: Date;
}

export interface BitacoraCreationAttributes extends Optional<BitacoraAttributes, 'id' | 'createdAt'> {}

export interface ComentarioAttributes {
  id: number;
  reportId: number;
  userId: number;
  content: string;
  createdAt?: Date;
}

export interface ComentarioCreationAttributes extends Optional<ComentarioAttributes, 'id' | 'createdAt'> {}

export interface EstadisticaAttributes {
  id: number;
  reportId: number;
  userId: number;
  commentCount: number;
  createdAt?: Date;
}

export interface EstadisticaCreationAttributes extends Optional<EstadisticaAttributes, 'id' | 'createdAt'> {}

export interface ReporteAttributes {
  id: number;
  title: string;
  description: string;
  userId: number;
  createdAt?: Date;
}

export interface ReporteCreationAttributes extends Optional<ReporteAttributes, 'id' | 'createdAt'> {}

export interface RolAttributes {
  id: number;
  name: string;
  createdAt?: Date;
}

export interface RolCreationAttributes extends Optional<RolAttributes, 'id' | 'createdAt'> {}

export interface TipoProblemaAttributes {
  id: number;
  name: string;
  createdAt?: Date;
}

export interface TipoProblemaCreationAttributes extends Optional<TipoProblemaAttributes, 'id' | 'createdAt'> {}

export interface UsuarioAttributes {
  id: number;
  nombre: string;
  correo: string;
  contraseña: string;
  rol_id: number;
  creado_en?: Date;
}

export interface UsuarioCreationAttributes extends Optional<UsuarioAttributes, 'id' | 'creado_en'> {}
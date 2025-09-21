import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('monitoreo_hidrico', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});

export default sequelize;

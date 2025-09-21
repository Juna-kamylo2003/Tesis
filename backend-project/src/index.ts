import express from 'express';
import cors from 'cors'; 
import path from 'path';
import usuarioRoutes from './routes/usuario.routes';
import rolRoutes from './routes/rol.routes';
import tipoProblemaRoutes from './routes/tipoProblema.routes';
import reporteRoutes from './routes/reporte.routes';
import comentarioRoutes from './routes/comentario.routes';
import estadisticaRoutes from './routes/estadistica.routes';
import bitacoraRoutes from './routes/bitacora.routes';
import reaccionRoutes from './routes/reaccion.routes';
import sequelize from './db/database';
import { errorHandler } from './middlewares/errorHandler';
import './model/index'; // Esto asegura que las asociaciones se cargan antes de usar los modelos
import estadisticaEnVivoRoutes from './routes/estadistica.routes';

const app = express();
const PORT = 3000;

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

//app.use('/img', express.static(path.join(__dirname, '..', 'public', 'img')));
app.use('/img', express.static(path.join(__dirname, '../public/img')));

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/roles', rolRoutes);
app.use('/api/tipos_problema', tipoProblemaRoutes);
app.use('/api/reportes', reporteRoutes);
app.use('/api/comentarios', comentarioRoutes);
app.use('/api/estadisticas', estadisticaRoutes);
app.use('/api/bitacora', bitacoraRoutes);
app.use('/api/reacciones', reaccionRoutes);
app.use('/api/estadisticas-vivo', estadisticaEnVivoRoutes);

app.use(errorHandler);

sequelize.sync({ force: false }).then(() => {
  console.log('Base de datos sincronizada');
  app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
});

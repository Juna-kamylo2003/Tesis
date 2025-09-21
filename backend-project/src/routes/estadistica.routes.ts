import { Router } from 'express';
import { EstadisticaEnVivoController } from '../controller/EstadisticaEnVivoController';

const router = Router();

// Rutas existentes
router.get('/generales', EstadisticaEnVivoController.generales);
router.get('/por-tipo', EstadisticaEnVivoController.porTipo);
router.get('/por-usuario', EstadisticaEnVivoController.porUsuario);
router.get('/por-ubicacion', EstadisticaEnVivoController.porUbicacion);
router.get('/por-fecha', EstadisticaEnVivoController.porFecha);
router.get('/con-filtros', EstadisticaEnVivoController.conFiltros);
router.get('/top-usuarios', EstadisticaEnVivoController.topUsuarios);

// NUEVAS RUTAS
router.get('/por-hora', EstadisticaEnVivoController.porHora);
router.get('/tipo-y-fecha', EstadisticaEnVivoController.tipoYFecha);
router.get('/usuario-y-tipo', EstadisticaEnVivoController.usuarioYTipo);
router.get('/promedio-reportes', EstadisticaEnVivoController.promedioReportes);
router.get('/reportes-mas-comentarios', EstadisticaEnVivoController.reportesConMasComentarios);
router.get('/reportes-mas-reacciones', EstadisticaEnVivoController.reportesConMasReacciones);
router.get('/usuarios-mas-activos', EstadisticaEnVivoController.usuariosMasActivos);
router.get('/mapa-calor', EstadisticaEnVivoController.mapaCalor);

export default router;
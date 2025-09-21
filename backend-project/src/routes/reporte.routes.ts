import { Router } from 'express';
import { upload } from '../middlewares/upload';
import { ReporteController } from '../controller/ReporteController';
import { requireAuth } from '../middlewares/auth';
import { requireAdmin } from '../middlewares/requireAdmin';

const router = Router();

// Rutas públicas (sin autenticación)
router.post('/', upload.single('foto'), ReporteController.crear);
router.get('/', ReporteController.listar);
router.get('/:id', ReporteController.buscarPorId);

// Rutas que requieren autenticación
router.put('/:id', requireAuth, ReporteController.actualizar);
router.delete('/:id', requireAuth, ReporteController.eliminar);
router.get('/usuario/:usuarioId', requireAuth, ReporteController.listarPorUsuario);

// ✅ RUTAS PARA ESTADÍSTICAS E INFORMES
// Estadísticas generales (requiere autenticación)
router.get('/estadisticas/generales', requireAuth, ReporteController.estadisticas);

// Informes administrativos (requiere ser admin)
router.get('/estadisticas/actividad', requireAuth, requireAdmin, ReporteController.informeActividad);
router.get('/estadisticas/rankings', requireAuth, requireAdmin, ReporteController.rankings);
router.get('/estadisticas/geografico', requireAuth, requireAdmin, ReporteController.geografico);
router.get('/estadisticas/personalizado', requireAuth, requireAdmin, ReporteController.personalizado);

export default router;
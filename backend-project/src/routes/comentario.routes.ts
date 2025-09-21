import { Router } from 'express';
import { ComentarioController } from '../controller/ComentarioController';

const router = Router();

router.post('/', ComentarioController.crear);
router.get('/', ComentarioController.listar);
router.get('/:id', ComentarioController.buscarPorId);
// ...existing code...
router.get('/reporte/:reporteId', ComentarioController.listarPorReporte);
// ...existing code...
router.put('/:id', ComentarioController.actualizar);
router.delete('/:id', ComentarioController.eliminar);

export default router;
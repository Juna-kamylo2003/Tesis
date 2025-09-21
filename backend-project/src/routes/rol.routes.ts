import { Router } from 'express';
import { ReporteController } from '../controller/ReporteController';

const router = Router();

router.post('/', ReporteController.crear);
router.get('/', ReporteController.listar);
router.get('/:id', ReporteController.buscarPorId);
router.put('/:id', ReporteController.actualizar);
router.delete('/:id', ReporteController.eliminar);

export default router;

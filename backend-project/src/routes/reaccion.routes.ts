import { Router } from 'express';
import { ReaccionController } from '../controller/ReaccionController';

const router = Router();

router.post('/', ReaccionController.crear);
router.get('/reporte/:reporteId', ReaccionController.listarPorReporte);
router.delete('/', ReaccionController.eliminar);

export default router;
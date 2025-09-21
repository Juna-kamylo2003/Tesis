import { Router } from 'express';
import { TipoProblemaController } from '../controller/TipoProblemaController';

const router = Router();

router.post('/', TipoProblemaController.crear);
router.get('/', TipoProblemaController.listar);
router.get('/:id', TipoProblemaController.buscarPorId);
router.put('/:id', TipoProblemaController.actualizar);
router.delete('/:id', TipoProblemaController.eliminar);

export default router;
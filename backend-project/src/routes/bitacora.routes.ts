import { Router } from 'express';
import { BitacoraController } from '../controller/BitacoraController';

const router = Router();

router.post('/', BitacoraController.crear);
router.get('/', BitacoraController.listar);
//router.get('/:id', BitacoraController.buscarPorId);
router.put('/:id', BitacoraController.actualizar);
router.delete('/:id', BitacoraController.eliminar);

export default router;
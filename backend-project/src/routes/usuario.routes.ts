import { Router } from 'express';
import { UsuarioController } from '../controller/UsuarioController';
import multer from 'multer';
import path from 'path';
import { requireAuth } from '../middlewares/auth';
import { requireAdmin } from '../middlewares/requireAdmin';

const router = Router();

// Configuración de multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../public/img'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Registro y login públicos
router.post('/', upload.single('foto'), UsuarioController.crear);
router.post('/login', UsuarioController.login);

// Rutas protegidas (solo admin)
router.get('/', requireAuth, requireAdmin, UsuarioController.listar);
router.get('/:id', requireAuth, requireAdmin, UsuarioController.buscarPorId);
router.put('/:id', requireAuth, requireAdmin, UsuarioController.actualizar);
router.delete('/:id', requireAuth, requireAdmin, UsuarioController.eliminar);

export default router;
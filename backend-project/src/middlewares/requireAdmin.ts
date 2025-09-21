import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  console.log('🔑 [ADMIN CHECK] Usuario:', req.usuario?.id, 'Rol:', req.usuario?.rol?.nombre);
  
  if (req.usuario && req.usuario.rol && req.usuario.rol.nombre === 'admin') {
    console.log('✅ [ADMIN CHECK] Acceso autorizado para admin');
    return next();
  }
  
  console.log('❌ [ADMIN CHECK] Acceso denegado - no es admin');
  return res.status(403).json({ mensaje: 'Acceso solo para administradores' });
}
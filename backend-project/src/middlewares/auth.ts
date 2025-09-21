import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Usuario from '../model/Usuario';
import Rol from '../model/Rol';

export interface AuthRequest extends Request {
  usuario?: any;
}

export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ mensaje: 'Token requerido' });

  const token = authHeader.split(' ')[1];
  try {
    const decoded: any = jwt.verify(token, 'secreto_super_seguro');
    const usuario = await Usuario.findByPk(decoded.id, { include: [{ model: Rol, as: 'rol' }] });
    if (!usuario) return res.status(401).json({ mensaje: 'Usuario no encontrado' });
    req.usuario = usuario;
    next();
  } catch (error) {
    res.status(401).json({ mensaje: 'Token inválido' });
  }
}
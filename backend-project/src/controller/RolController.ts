import { Request, Response } from 'express';
import Rol from '../model/Rol';

export const RolController = {
  async crear(req: Request, res: Response) {
    try {
      const nuevoRol = await Rol.create(req.body);
      res.status(201).json(nuevoRol);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al crear el rol', error });
    }
  },

  async listar(req: Request, res: Response) {
    try {
      const roles = await Rol.findAll();
      res.json(roles);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al obtener roles', error });
    }
  },

  async buscarPorId(req: Request, res: Response) {
    try {
      const rol = await Rol.findByPk(req.params.id);
      if (!rol) return res.status(404).json({ mensaje: 'Rol no encontrado' });
      res.json(rol);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al buscar el rol', error });
    }
  },

  async eliminar(req: Request, res: Response) {
    try {
      const eliminado = await Rol.destroy({ where: { id: req.params.id } });
      res.json({ mensaje: eliminado ? 'Rol eliminado' : 'Rol no encontrado' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al eliminar el rol', error });
    }
  },

  async actualizar(req: Request, res: Response) {
    try {
      const actualizado = await Rol.update(req.body, { where: { id: req.params.id } });
      res.json({ mensaje: actualizado[0] ? 'Rol actualizado' : 'Rol no encontrado' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al actualizar el rol', error });
    }
  },
};
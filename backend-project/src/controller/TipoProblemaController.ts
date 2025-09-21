import { Request, Response } from 'express';
import TipoProblema from '../model/TipoProblema';

export const TipoProblemaController = {
  async crear(req: Request, res: Response) {
    try {
      const nuevoTipoProblema = await TipoProblema.create(req.body);
      res.status(201).json(nuevoTipoProblema);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al crear el tipo de problema', error });
    }
  },

  async listar(req: Request, res: Response) {
    try {
      const tiposProblema = await TipoProblema.findAll();
      res.json(tiposProblema);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al obtener tipos de problema', error });
    }
  },

  async buscarPorId(req: Request, res: Response) {
    try {
      const tipoProblema = await TipoProblema.findByPk(req.params.id);
      if (!tipoProblema) return res.status(404).json({ mensaje: 'Tipo de problema no encontrado' });
      res.json(tipoProblema);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al buscar el tipo de problema', error });
    }
  },

  async eliminar(req: Request, res: Response) {
    try {
      const eliminado = await TipoProblema.destroy({ where: { id: req.params.id } });
      res.json({ mensaje: eliminado ? 'Tipo de problema eliminado' : 'Tipo de problema no encontrado' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al eliminar el tipo de problema', error });
    }
  },

  async actualizar(req: Request, res: Response) {
    try {
      const actualizado = await TipoProblema.update(req.body, { where: { id: req.params.id } });
      res.json({ mensaje: actualizado[0] ? 'Tipo de problema actualizado' : 'Tipo de problema no encontrado' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al actualizar el tipo de problema', error });
    }
  },
};
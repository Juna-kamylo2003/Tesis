import { Request, Response } from 'express';
import Estadistica from '../model/Estadistica';

export const EstadisticaController = {
  async crear(req: Request, res: Response) {
    try {
      const nuevaEstadistica = await Estadistica.create(req.body);
      res.status(201).json(nuevaEstadistica);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al crear la estadística', error });
    }
  },

  async listar(req: Request, res: Response) {
    try {
      const estadisticas = await Estadistica.findAll();
      res.json(estadisticas);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al obtener estadísticas', error });
    }
  },

  async buscarPorId(req: Request, res: Response) {
    try {
      const estadistica = await Estadistica.findByPk(req.params.id);
      if (!estadistica) return res.status(404).json({ mensaje: 'Estadística no encontrada' });
      res.json(estadistica);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al buscar la estadística', error });
    }
  },

  async eliminar(req: Request, res: Response) {
    try {
      const eliminado = await Estadistica.destroy({ where: { id: req.params.id } });
      res.json({ mensaje: eliminado ? 'Estadística eliminada' : 'Estadística no encontrada' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al eliminar la estadística', error });
    }
  },

  async actualizar(req: Request, res: Response) {
    try {
      const actualizado = await Estadistica.update(req.body, { where: { id: req.params.id } });
      res.json({ mensaje: actualizado[0] ? 'Estadística actualizada' : 'Estadística no encontrada' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al actualizar la estadística', error });
    }
  },
};
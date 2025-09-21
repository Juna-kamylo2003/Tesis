import { Request, Response } from 'express';
import Bitacora from '../model/Bitacora';
import Usuario from '../model/Usuario';
import Rol from '../model/Rol';

export const BitacoraController = {


  async crear(req: Request, res: Response) {
  try {
    const nuevaEntrada = await Bitacora.create({
      ...req.body,
      user_agent: req.headers['user-agent'],
      info_adicional: req.body.info_adicional || null,
    });
    res.status(201).json(nuevaEntrada);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear la entrada en la bitácora', error });
  }
},

  async listar(req: Request, res: Response) {
  try {
    const entradas = await Bitacora.findAll({
      include: [
        { model: Usuario, as: 'usuario', attributes: ['nombre', 'correo', 'foto'] },
        { model: Rol, as: 'rol', attributes: ['nombre'] }
      ],
      order: [['fecha', 'DESC']]
    });
    res.json(entradas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener las entradas de la bitácora', error });
  }
},

  async actualizar(req: Request, res: Response) {
    try {
      const [actualizado] = await Bitacora.update(req.body, { where: { id: req.params.id } });
      res.json({ mensaje: actualizado ? 'Entrada actualizada' : 'Entrada no encontrada' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al actualizar la entrada en la bitácora', error });
    }
  },

  async eliminar(req: Request, res: Response) {
    try {
      const eliminado = await Bitacora.destroy({ where: { id: req.params.id } });
      res.json({ mensaje: eliminado ? 'Entrada eliminada' : 'Entrada no encontrada' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al eliminar la entrada en la bitácora', error });
    }
  },
};
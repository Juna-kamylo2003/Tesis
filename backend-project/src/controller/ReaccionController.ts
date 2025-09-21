import { Request, Response } from 'express';
import Reaccion from '../model/Reaccion';
import Usuario from '../model/Usuario';
import Bitacora from '../model/Bitacora';


export const ReaccionController = {
 

// ...existing code...
async crear(req: Request, res: Response) {
  try {
    const { usuario_id, reporte_id, tipo } = req.body;

    // Verifica que el usuario exista
    const usuario = await Usuario.findByPk(usuario_id);
    if (!usuario) {
      return res.status(400).json({ mensaje: 'Usuario no válido.' });
    }

    const existente = await Reaccion.findOne({ where: { usuario_id, reporte_id, tipo } });
    if (existente) {
      return res.status(400).json({ mensaje: 'Ya reaccionaste a este reporte.' });
    }
    const reaccion = await Reaccion.create({ usuario_id, reporte_id, tipo });

    // Auditar creación de reacción
    await Bitacora.create({
      usuario_id,
      rol_id: usuario.rol_id, // Usa el rol real del usuario
      accion: 'crear_reaccion',
      entidad: 'reaccion',
      entidad_id: reaccion.id,
      descripcion: `El usuario ${usuario_id} dio reacción '${tipo}' al reporte ${reporte_id}`,
      ip: req.ip,
      user_agent: req.headers['user-agent'],
      info_adicional: JSON.stringify({ tipo })
    });

    res.status(201).json(reaccion);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear la reacción', error });
  }
},

async eliminar(req: Request, res: Response) {
  try {
    const { usuario_id, reporte_id, tipo } = req.body;
    const eliminado = await Reaccion.destroy({ where: { usuario_id, reporte_id, tipo } });

    // Auditar eliminación de reacción
    await Bitacora.create({
      usuario_id,
      rol_id: req.usuario?.rol_id || 1,
      accion: 'eliminar_reaccion',
      entidad: 'reaccion',
      descripcion: `El usuario ${usuario_id} eliminó reacción '${tipo}' en reporte ${reporte_id}`,
      ip: req.ip,
      user_agent: req.headers['user-agent'],
      info_adicional: JSON.stringify({ tipo })
    });

    res.json({ mensaje: eliminado ? 'Reacción eliminada' : 'No encontrada' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar la reacción', error });
  }
},
  async listarPorReporte(req: Request, res: Response) {
    try {
      const { reporteId } = req.params;
      const reacciones = await Reaccion.findAll({
        where: { reporte_id: reporteId },
        include: [{ model: Usuario, as: 'usuario', attributes: ['nombre', 'foto'] }]
      });
      res.json(reacciones);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al obtener reacciones', error });
    }
  },
};
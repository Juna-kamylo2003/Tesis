import { Request, Response } from 'express';
import Comentario from '../model/Comentario';
import Usuario from '../model/Usuario';
import Bitacora from '../model/Bitacora';

// Extiende la interfaz Request para incluir 'usuario'
declare global {
  namespace Express {
    interface Request {
      usuario?: {
        id: number;
        rol_id: number;
        // agrega otros campos si es necesario
      };
    }
  }
}


export const ComentarioController = {

  async crear(req: Request, res: Response) {
  try {
    const { usuario_id, reporte_id, contenido } = req.body;

    // Verifica que el usuario exista
    const usuario = await Usuario.findByPk(usuario_id);
    if (!usuario) {
      return res.status(400).json({ mensaje: 'Usuario no válido.' });
    }

    const nuevoComentario = await Comentario.create({ usuario_id, reporte_id, contenido });

    // Auditar en bitácora
    await Bitacora.create({
      usuario_id: usuario.id,
      rol_id: usuario.rol_id,
      accion: 'comentar_reporte',
      entidad: 'comentario',
      entidad_id: nuevoComentario.id,
      descripcion: `Comentario creado en reporte #${nuevoComentario.reporte_id}`,
      ip: req.ip,
      user_agent: req.headers['user-agent'],
      info_adicional: JSON.stringify({ comentario: nuevoComentario })
    });

    res.status(201).json(nuevoComentario);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el comentario', error });
  }
},

  async listar(req: Request, res: Response) {
  try {
    const comentarios = await Comentario.findAll({
      include: [
        { model: Usuario, as: 'usuario', attributes: ['nombre'] }
      ]
    });
    res.json(comentarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener comentarios', error });
  }
},


async eliminar(req: Request, res: Response) {
  try {
    const comentario = await Comentario.findByPk(req.params.id);
    if (!comentario) {
      return res.json({ mensaje: 'Comentario no encontrado' });
    }
    await Comentario.destroy({ where: { id: req.params.id } });

    // Auditar en bitácora
    const usuario = await Usuario.findByPk(comentario.usuario_id);
    if (usuario) {
      await Bitacora.create({
        usuario_id: usuario.id,
        rol_id: usuario.rol_id,
        accion: 'eliminar_comentario',
        entidad: 'comentario',
        entidad_id: comentario.id,
        descripcion: `Comentario eliminado en reporte #${comentario.reporte_id}`,
        ip: req.ip,
        user_agent: req.headers['user-agent'],
        info_adicional: JSON.stringify({ comentario })
      });
    }

    res.json({ mensaje: 'Comentario eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el comentario', error });
  }
},

async actualizar(req: Request, res: Response) {
  try {
    const comentario = await Comentario.findByPk(req.params.id);
    if (!comentario) {
      return res.json({ mensaje: 'Comentario no encontrado' });
    }
    await Comentario.update(req.body, { where: { id: req.params.id } });

    // Auditar en bitácora
    const usuario = await Usuario.findByPk(comentario.usuario_id);
    if (usuario) {
      await Bitacora.create({
        usuario_id: usuario.id,
        rol_id: usuario.rol_id,
        accion: 'actualizar_comentario',
        entidad: 'comentario',
        entidad_id: comentario.id,
        descripcion: `Comentario actualizado en reporte #${comentario.reporte_id}`,
        ip: req.ip,
        user_agent: req.headers['user-agent'],
        info_adicional: JSON.stringify({ cambios: req.body })
      });
    }

    res.json({ mensaje: 'Comentario actualizado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar el comentario', error });
  }
},


async listarPorReporte(req: Request, res: Response) {
  try {
    const { reporteId } = req.params;
    const comentarios = await Comentario.findAll({
      where: { reporte_id: reporteId },
      order: [['fecha', 'ASC']],
      include: [
        { model: Usuario, as: 'usuario', attributes: ['nombre'] }
      ]
    });
    res.json(comentarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener comentarios', error });
  }
},
// ...existing code...
  async buscarPorId(req: Request, res: Response) {
    try {
      const comentario = await Comentario.findByPk(req.params.id);
      if (!comentario) return res.status(404).json({ mensaje: 'Comentario no encontrado' });
      res.json(comentario);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al buscar el comentario', error });
    }
  },

};
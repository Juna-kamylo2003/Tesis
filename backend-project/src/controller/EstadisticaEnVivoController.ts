import { Request, Response } from 'express';
import Usuario from '../model/Usuario';
import Reporte from '../model/Reporte';
import Comentario from '../model/Comentario';
import TipoProblema from '../model/TipoProblema';
import { Op } from 'sequelize';
import Reaccion from '../model/Reaccion';


export const EstadisticaEnVivoController = {
 
  async generales(req: Request, res: Response) {
  try {
    const totalUsuarios = await Usuario.count();
    const totalReportes = await Reporte.count();
    const totalComentarios = await Comentario.count();

    // Reportes pendientes
    const reportesPendientes = await Reporte.count({
      where: { estado: 'pendiente' }
    });

    // Reportes de hoy
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const mañana = new Date(hoy);
    mañana.setDate(hoy.getDate() + 1);

    const reportesHoy = await Reporte.count({
      where: {
        fecha_reporte: {
          [Op.gte]: hoy,
          [Op.lt]: mañana
        }
      }
    });

    res.json({
      totalUsuarios,
      totalReportes,
      totalComentarios,
      reportesPendientes,
      reportesHoy
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener estadísticas generales', error });
  }
},

  async porTipo(req: Request, res: Response) {
    try {
      const datos = await Reporte.findAll({
        attributes: [
          'tipo_problema_id',
          [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
        ],
        include: [{ model: TipoProblema, as: 'tipoProblema', attributes: ['descripcion'] }],
        group: ['tipo_problema_id', 'tipoProblema.id'],
        raw: true,
        nest: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener estadísticas por tipo', error });
    }
  },

  async porUsuario(req: Request, res: Response) {
    try {
      const datos = await Reporte.findAll({
        attributes: [
          'usuario_id',
          [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
        ],
        include: [{ model: Usuario, as: 'usuario', attributes: ['nombre'] }],
        group: ['usuario_id', 'usuario.id'],
        raw: true,
        nest: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener estadísticas por usuario', error });
    }
  },
  async porUbicacion(req: Request, res: Response) {
    try {
      const datos = await Reporte.findAll({
        attributes: [
          'ubicacion',
          [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
        ],
        group: ['ubicacion'],
        order: [[Reporte.sequelize!.literal('total'), 'DESC']],
        raw: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener estadísticas por ubicación', error });
    }
  },

  // Reportes por fecha (con filtros)
  async porFecha(req: Request, res: Response) {
    try {
      const { fechaInicio, fechaFin, agrupacion = 'dia' } = req.query;
      
      let formatoFecha;
      switch (agrupacion) {
        case 'mes': formatoFecha = '%Y-%m'; break;
        case 'semana': formatoFecha = '%Y-%u'; break;
        default: formatoFecha = '%Y-%m-%d'; break;
      }

      const whereClause: any = {};
      if (fechaInicio && fechaFin) {
        whereClause.fecha_reporte = {
          [Op.between]: [new Date(fechaInicio as string), new Date(fechaFin as string)]
        };
      }

      const datos = await Reporte.findAll({
        attributes: [
          [Reporte.sequelize!.fn('DATE_FORMAT', Reporte.sequelize!.col('fecha_reporte'), formatoFecha), 'periodo'],
          [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
        ],
        where: whereClause,
        group: ['periodo'],
        order: [['periodo', 'ASC']],
        raw: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener estadísticas por fecha', error });
    }
  },

  
  // Top usuarios más activos
  async topUsuarios(req: Request, res: Response) {
    try {
      const datos = await Usuario.findAll({
        attributes: [
          'id', 'nombre',
          [Usuario.sequelize!.literal('(SELECT COUNT(*) FROM reportes WHERE reportes.usuario_id = Usuario.id)'), 'totalReportes'],
          [Usuario.sequelize!.literal('(SELECT COUNT(*) FROM comentarios WHERE comentarios.usuario_id = Usuario.id)'), 'totalComentarios']
        ],
        order: [[Usuario.sequelize!.literal('totalReportes'), 'DESC']],
        limit: 10,
        raw: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener top usuarios', error });
    }
  },
 

 
  // Estadísticas con filtros
  async conFiltros(req: Request, res: Response) {
    try {
      const { fechaInicio, fechaFin, tipoProblema, ubicacion } = req.query;
      
      const whereClause: any = {};
      if (fechaInicio && fechaFin) {
        whereClause.fecha_reporte = {
          [Op.between]: [new Date(fechaInicio as string), new Date(fechaFin as string)]
        };
      }
      if (tipoProblema) {
        whereClause.tipo_problema_id = tipoProblema;
      }
      if (ubicacion) {
        whereClause.ubicacion = { [Op.like]: `%${ubicacion}%` };
      }

      const datos = await Reporte.findAll({
        attributes: [
          'tipo_problema_id',
          [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
        ],
        include: [{ model: TipoProblema, as: 'tipoProblema', attributes: ['descripcion'] }],
        where: whereClause,
        group: ['tipo_problema_id', 'tipoProblema.id'],
        raw: true,
        nest: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener estadísticas con filtros', error });
    }
  },

  

  // NUEVOS MÉTODOS

  // Reportes por hora del día
  async porHora(req: Request, res: Response) {
    try {
      const datos = await Reporte.findAll({
        attributes: [
          [Reporte.sequelize!.fn('HOUR', Reporte.sequelize!.col('fecha_reporte')), 'hora'],
          [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
        ],
        group: [Reporte.sequelize!.fn('HOUR', Reporte.sequelize!.col('fecha_reporte'))],
        order: [[Reporte.sequelize!.fn('HOUR', Reporte.sequelize!.col('fecha_reporte')), 'ASC']],
        raw: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener estadísticas por hora', error });
    }
  },

  // Reportes por tipo + fecha (combinado)
  async tipoYFecha(req: Request, res: Response) {
    try {
      const { fechaInicio, fechaFin } = req.query;
      const whereClause: any = {};
      
      if (fechaInicio && fechaFin) {
        whereClause.fecha_reporte = {
          [Op.between]: [new Date(fechaInicio as string), new Date(fechaFin as string)]
        };
      }

      const datos = await Reporte.findAll({
        attributes: [
          [Reporte.sequelize!.fn('DATE', Reporte.sequelize!.col('fecha_reporte')), 'fecha'],
          'tipo_problema_id',
          [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
        ],
        include: [{ model: TipoProblema, as: 'tipoProblema', attributes: ['descripcion'] }],
        where: whereClause,
        group: [
          Reporte.sequelize!.fn('DATE', Reporte.sequelize!.col('fecha_reporte')),
          'tipo_problema_id',
          'tipoProblema.id'
        ],
        order: [[Reporte.sequelize!.fn('DATE', Reporte.sequelize!.col('fecha_reporte')), 'DESC']],
        raw: true,
        nest: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener estadísticas tipo+fecha', error });
    }
  },

  // Reportes por usuario + tipo de problema
  async usuarioYTipo(req: Request, res: Response) {
    try {
      const datos = await Reporte.findAll({
        attributes: [
          'usuario_id',
          'tipo_problema_id',
          [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
        ],
        include: [
          { model: Usuario, as: 'usuario', attributes: ['nombre'] },
          { model: TipoProblema, as: 'tipoProblema', attributes: ['descripcion'] }
        ],
        group: ['usuario_id', 'tipo_problema_id', 'usuario.id', 'tipoProblema.id'],
        order: [[Reporte.sequelize!.literal('total'), 'DESC']],
        limit: 20,
        raw: true,
        nest: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener estadísticas usuario+tipo', error });
    }
  },

  // Promedio de reportes por usuario
  async promedioReportes(req: Request, res: Response) {
    try {
      const totalUsuarios = await Usuario.count();
      const totalReportes = await Reporte.count();
      const promedio = totalUsuarios > 0 ? (totalReportes / totalUsuarios).toFixed(2) : 0;

      const usuariosConReportes = await Usuario.findAll({
        attributes: [
          'id', 'nombre',
          [Usuario.sequelize!.literal('(SELECT COUNT(*) FROM reportes WHERE reportes.usuario_id = Usuario.id)'), 'totalReportes']
        ],
        having: Usuario.sequelize!.literal('totalReportes > 0'),
        order: [[Usuario.sequelize!.literal('totalReportes'), 'DESC']],
        raw: true
      });

      res.json({
        promedioGeneral: promedio,
        totalUsuarios,
        totalReportes,
        usuariosActivos: usuariosConReportes.length,
        detalle: usuariosConReportes
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al calcular promedio de reportes', error });
    }
  },

  // Reportes con más comentarios
  async reportesConMasComentarios(req: Request, res: Response) {
    try {
      const datos = await Reporte.findAll({
        attributes: [
          'id', 'descripcion', 'ubicacion',
          [Reporte.sequelize!.literal('(SELECT COUNT(*) FROM comentarios WHERE comentarios.reporte_id = Reporte.id)'), 'totalComentarios']
        ],
        include: [
          { model: Usuario, as: 'usuario', attributes: ['nombre'] },
          { model: TipoProblema, as: 'tipoProblema', attributes: ['descripcion'] }
        ],
        having: Reporte.sequelize!.literal('totalComentarios > 0'),
        order: [[Reporte.sequelize!.literal('totalComentarios'), 'DESC']],
        limit: 15,
        raw: true,
        nest: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener reportes con más comentarios', error });
    }
  },

  // Reportes con más reacciones
  async reportesConMasReacciones(req: Request, res: Response) {
    try {
      const datos = await Reporte.findAll({
        attributes: [
          'id', 'descripcion', 'ubicacion',
          [Reporte.sequelize!.literal('(SELECT COUNT(*) FROM reacciones WHERE reacciones.reporte_id = Reporte.id)'), 'totalReacciones']
        ],
        include: [
          { model: Usuario, as: 'usuario', attributes: ['nombre'] },
          { model: TipoProblema, as: 'tipoProblema', attributes: ['descripcion'] }
        ],
        having: Reporte.sequelize!.literal('totalReacciones > 0'),
        order: [[Reporte.sequelize!.literal('totalReacciones'), 'DESC']],
        limit: 15,
        raw: true,
        nest: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener reportes con más reacciones', error });
    }
  },

  // Usuarios más activos (reportes + comentarios + reacciones)
  async usuariosMasActivos(req: Request, res: Response) {
    try {
      const datos = await Usuario.findAll({
        attributes: [
          'id', 'nombre', 'correo',
          [Usuario.sequelize!.literal('(SELECT COUNT(*) FROM reportes WHERE reportes.usuario_id = Usuario.id)'), 'totalReportes'],
          [Usuario.sequelize!.literal('(SELECT COUNT(*) FROM comentarios WHERE comentarios.usuario_id = Usuario.id)'), 'totalComentarios'],
          [Usuario.sequelize!.literal('(SELECT COUNT(*) FROM reacciones WHERE reacciones.usuario_id = Usuario.id)'), 'totalReacciones'],
          [Usuario.sequelize!.literal('(SELECT COUNT(*) FROM reportes WHERE reportes.usuario_id = Usuario.id) + (SELECT COUNT(*) FROM comentarios WHERE comentarios.usuario_id = Usuario.id) + (SELECT COUNT(*) FROM reacciones WHERE reacciones.usuario_id = Usuario.id)'), 'puntuacionTotal']
        ],
        order: [[Usuario.sequelize!.literal('puntuacionTotal'), 'DESC']],
        limit: 20,
        raw: true
      });
      res.json(datos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: 'Error al obtener usuarios más activos', error });
    }
  },

  // Mapa de calor (coordenadas con cantidad de reportes)
// Mapa de calor (coordenadas con cantidad de reportes)
// Mapa de calor (coordenadas con cantidad de reportes y estado)
// Mapa de calor (coordenadas con cantidad de reportes y estado)
async mapaCalor(req: Request, res: Response) {
  try {
    const { estados } = req.query; // ?estados=pendiente,en_proceso,resuelto ← CORREGIDO
    
    const whereClause: any = {
      [Op.and]: [
        { latitud: { [Op.not]: null } },
        { longitud: { [Op.not]: null } }
      ]
    };

    // Filtrar por estados si se proporcionan
    if (estados && typeof estados === 'string') {
      const estadosArray = estados.split(',').map(e => e.trim());
      whereClause.estado = { [Op.in]: estadosArray };
    }

    const datos = await Reporte.findAll({
      attributes: [
        'latitud', 'longitud', 'ubicacion', 'estado',
        [Reporte.sequelize!.fn('COUNT', Reporte.sequelize!.col('Reporte.id')), 'total']
      ],
      where: whereClause,
      group: ['latitud', 'longitud', 'ubicacion', 'estado'],
      order: [[Reporte.sequelize!.literal('total'), 'DESC']],
      raw: true
    });
    
    res.json(datos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener datos para mapa de calor', error });
  }
}
};
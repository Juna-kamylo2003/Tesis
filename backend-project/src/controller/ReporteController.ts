import { Request, Response } from 'express';
import { QueryTypes } from 'sequelize';
import sequelize from '../db/database';
import Reporte from '../model/Reporte';
import Usuario from '../model/Usuario';
import TipoProblema from '../model/TipoProblema';
import Comentario from '../model/Comentario';
import Reaccion from '../model/Reaccion';
import { AuthRequest } from '../middlewares/auth'; // ✅ Importar la interfaz correcta
import Bitacora from '../model/Bitacora';

export const ReporteController = {


 async crear(req: AuthRequest, res: Response) {
  console.log('LLEGA AL BACKEND', req.body, req.file);
  try {
    // Si hay archivo, guarda el nombre en req.body.foto
    if (req.file) {
      req.body.foto = 'img/' + req.file.filename;
    }

    const nuevoReporte = await Reporte.create(req.body);

    // Obtener usuario
    const usuarioId = req.usuario?.id || req.body.usuario_id;
    const usuario = await Usuario.findByPk(usuarioId);

    // Auditar creación de reporte
    if (usuario) {
      await Bitacora.create({
        usuario_id: usuario.id,
        rol_id: usuario.rol_id,
        accion: 'crear_reporte',
        entidad: 'reporte',
        entidad_id: nuevoReporte.id,
        descripcion: `Creó el reporte con id ${nuevoReporte.id}`,
        ip: req.ip,
        user_agent: req.headers['user-agent'],
        info_adicional: JSON.stringify({ reporte: nuevoReporte })
      });
    }

    res.status(201).json(nuevoReporte);
  } catch (error: any) {
    console.error('Error al crear reporte:', error);
    res.status(500).json({ mensaje: 'Error al crear el reporte', error: error.message });
  }
},

async actualizar(req: AuthRequest, res: Response) {
  try {
    const [filasAfectadas] = await Reporte.update(req.body, { where: { id: req.params.id } });
    const reporte = await Reporte.findByPk(req.params.id);

    // Obtener usuario
    const usuarioId = req.usuario?.id || reporte?.usuario_id;
    const usuario = usuarioId ? await Usuario.findByPk(usuarioId) : null;

    // Auditar actualización
    if (usuario && reporte) {
      await Bitacora.create({
        usuario_id: usuario.id,
        rol_id: usuario.rol_id,
        accion: 'actualizar_reporte',
        entidad: 'reporte',
        entidad_id: Number(req.params.id),
        descripcion: `Actualizó el reporte con id ${req.params.id}`,
        ip: req.ip,
        user_agent: req.headers['user-agent'],
        info_adicional: JSON.stringify({ cambios: req.body })
      });
    }

    res.json({ mensaje: filasAfectadas ? 'Reporte actualizado correctamente' : 'Reporte no encontrado' });
  } catch (error: any) {
    res.status(500).json({ mensaje: 'Error al actualizar el reporte', error: error.message });
  }
},

async eliminar(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    const reporte = await Reporte.findByPk(id);
    const eliminado = await Reporte.destroy({ where: { id } });

    // Obtener usuario
    const usuarioId = req.usuario?.id || reporte?.usuario_id;
    const usuario = usuarioId ? await Usuario.findByPk(usuarioId) : null;

    // Auditar eliminación
    if (usuario && reporte) {
      await Bitacora.create({
        usuario_id: usuario.id,
        rol_id: usuario.rol_id,
        accion: 'eliminar_reporte',
        entidad: 'reporte',
        entidad_id: Number(id),
        descripcion: `Eliminó el reporte con id ${id}`,
        ip: req.ip,
        user_agent: req.headers['user-agent']
      });
    }

    if (eliminado) {
      res.json({ mensaje: 'Reporte eliminado correctamente' });
    } else {
      res.status(404).json({ mensaje: 'Reporte no encontrado' });
    }
  } catch (error: any) {
    console.error('Error al eliminar reporte:', error);
    res.status(500).json({ mensaje: 'Error al eliminar el reporte', error: error.message });
  }
},



  async listar(req: Request, res: Response) {
    try {
      const reportes = await Reporte.findAll({
        include: [
          { model: Usuario, as: 'usuario', attributes: ['nombre','foto'] },
          { model: TipoProblema, as: 'tipoProblema', attributes: ['descripcion'] }
        ]
      });
      res.json(reportes);
    } catch (error: any) {
      res.status(500).json({ mensaje: 'Error al obtener reportes', error: error.message });
    }
  },

  async buscarPorId(req: Request, res: Response) {
    try {
      const reporte = await Reporte.findByPk(req.params.id);
      if (!reporte) return res.status(404).json({ mensaje: 'Reporte no encontrado' });
      res.json(reporte);
    } catch (error: any) {
      res.status(500).json({ mensaje: 'Error al buscar el reporte', error: error.message });
    }
  },


  async listarPorUsuario(req: AuthRequest, res: Response) {
    try {
      const { usuarioId } = req.params;
      const reportes = await Reporte.findAll({
        where: { usuario_id: usuarioId },
        include: [
          { model: TipoProblema, as: 'tipoProblema', attributes: ['descripcion'] }
        ],
        order: [['fecha_reporte', 'DESC']]
      });
      res.json(reportes);
    } catch (error: any) {
      res.status(500).json({ mensaje: 'Error al obtener reportes del usuario', error: error.message });
    }
  },

  // ✅ NUEVOS MÉTODOS PARA ESTADÍSTICAS E INFORMES
  
  // 📊 ESTADÍSTICAS GENERALES
  async estadisticas(req: AuthRequest, res: Response) {
    try {
      console.log('🔍 [REPORTES] Generando estadísticas generales...');
      console.log('🔑 [REPORTES] Usuario autenticado:', req.usuario?.id);

      const [
        totalUsuarios,
        totalReportes,
        totalComentarios,
        totalReacciones,
        reportesHoy,
        reportesSemana,
        reportesMes,
        usuariosActivos,
        promedioReportesPorUsuario,
        reportesPorEstado
      ] = await Promise.all([
        Usuario.count(),
        Reporte.count(),
        Comentario.count(),
        Reaccion.count(),
        Reporte.count({
          where: sequelize.where(
            sequelize.fn('DATE', sequelize.col('fecha_reporte')),
            sequelize.fn('CURDATE')
          )
        }),
        Reporte.count({
          where: sequelize.where(
            sequelize.fn('DATE', sequelize.col('fecha_reporte')),
            '>=',
            sequelize.fn('DATE_SUB', sequelize.fn('CURDATE'), sequelize.literal('INTERVAL 7 DAY'))
          )
        }),
        Reporte.count({
          where: sequelize.where(
            sequelize.fn('DATE', sequelize.col('fecha_reporte')),
            '>=',
            sequelize.fn('DATE_SUB', sequelize.fn('CURDATE'), sequelize.literal('INTERVAL 30 DAY'))
          )
        }),
        Usuario.count({
          include: [{
            model: Reporte,
            as: 'reportes',
            required: true
          }]
        }),
        sequelize.query(`
          SELECT AVG(reportes_por_usuario) as promedio
          FROM (
            SELECT COUNT(*) as reportes_por_usuario 
            FROM reportes 
            GROUP BY usuario_id
          ) as subquery
        `, { type: QueryTypes.SELECT }),
        sequelize.query(`
          SELECT 
            estado,
            COUNT(*) as total,
            ROUND((COUNT(*) * 100.0 / (SELECT COUNT(*) FROM reportes)), 2) as porcentaje
          FROM reportes 
          GROUP BY estado
          ORDER BY total DESC
        `, { type: QueryTypes.SELECT })
      ]);

      const estadisticas = {
        resumen: {
          totalUsuarios,
          totalReportes,
          totalComentarios,
          totalReacciones,
          reportesHoy,
          reportesSemana,
          reportesMes,
          usuariosActivos,
          promedioReportesPorUsuario: parseFloat((promedioReportesPorUsuario as any)[0]?.promedio || 0),
          tasaActividad: totalReportes > 0 ? ((usuariosActivos / totalUsuarios) * 100).toFixed(2) : 0
        },
        porEstado: reportesPorEstado,
        fechaGeneracion: new Date().toISOString()
      };

      console.log('✅ [REPORTES] Estadísticas generales generadas:', estadisticas.resumen);
      res.json(estadisticas);

    } catch (error) {
      console.error('❌ [REPORTES] Error generando estadísticas:', error);
      res.status(500).json({ mensaje: 'Error al generar estadísticas', error: (error as any).message });
    }
  },

  // 📈 INFORME DE ACTIVIDAD TEMPORAL
  async informeActividad(req: AuthRequest, res: Response) {
    try {
      const { periodo = 'mes', fechaInicio, fechaFin } = req.query;
      console.log(`🔍 [REPORTES] Generando informe de actividad - período: ${periodo}`);
      console.log('🔑 [REPORTES] Admin autenticado:', req.usuario?.id);

      let formatoFecha: string;
      let intervalo: string;

      switch (periodo) {
        case 'dia':
          formatoFecha = '%Y-%m-%d %H:00:00';
          intervalo = 'INTERVAL 24 HOUR';
          break;
        case 'semana':
          formatoFecha = '%Y-%m-%d';
          intervalo = 'INTERVAL 7 DAY';
          break;
        case 'mes':
          formatoFecha = '%Y-%m-%d';
          intervalo = 'INTERVAL 30 DAY';
          break;
        case 'year':
          formatoFecha = '%Y-%m';
          intervalo = 'INTERVAL 12 MONTH';
          break;
        default:
          formatoFecha = '%Y-%m-%d';
          intervalo = 'INTERVAL 30 DAY';
      }

      const whereClause = fechaInicio && fechaFin 
        ? `WHERE fecha_reporte BETWEEN '${fechaInicio}' AND '${fechaFin}'`
        : `WHERE fecha_reporte >= DATE_SUB(NOW(), ${intervalo})`;

      const actividad = await sequelize.query(`
        SELECT 
          DATE_FORMAT(fecha_reporte, '${formatoFecha}') as periodo,
          COUNT(*) as total_reportes,
          COUNT(DISTINCT usuario_id) as usuarios_activos,
          AVG(CASE WHEN estado = 'resuelto' THEN 1 ELSE 0 END) * 100 as tasa_resolucion
        FROM reportes 
        ${whereClause}
        GROUP BY DATE_FORMAT(fecha_reporte, '${formatoFecha}')
        ORDER BY periodo ASC
        LIMIT 100
      `, { type: QueryTypes.SELECT });

      const tendencias = await sequelize.query(`
        SELECT 
          tp.descripcion as tipo,
          COUNT(*) as total,
          DATE_FORMAT(r.fecha_reporte, '%Y-%m') as mes
        FROM reportes r
        JOIN tipo_problemas tp ON r.tipo_problema_id = tp.id
        ${whereClause.replace('WHERE', 'WHERE r.')}
        GROUP BY tp.id, DATE_FORMAT(r.fecha_reporte, '%Y-%m')
        ORDER BY mes DESC, total DESC
      `, { type: QueryTypes.SELECT });

      res.json({
        actividad,
        tendencias,
        periodo,
        fechaGeneracion: new Date().toISOString()
      });

    } catch (error) {
      console.error('❌ [REPORTES] Error en informe de actividad:', error);
      res.status(500).json({ mensaje: 'Error al generar informe de actividad', error: (error as any).message });
    }
  },

  // 🏆 TOP RANKINGS Y MÉTRICAS
  async rankings(req: AuthRequest, res: Response) {
    try {
      console.log('🔍 [REPORTES] Generando rankings...');
      console.log('🔑 [REPORTES] Admin autenticado:', req.usuario?.id);

      const [
        topUsuarios,
        topUbicaciones,
        topTiposProblemas,
        usuariosMasActivos,
        reportesMasEngagement
      ] = await Promise.all([
        // Top usuarios por reportes
        sequelize.query(`
          SELECT 
            u.id,
            u.nombre,
            u.correo,
            COUNT(r.id) as total_reportes,
            COUNT(CASE WHEN r.estado = 'resuelto' THEN 1 END) as reportes_resueltos,
            ROUND(COUNT(CASE WHEN r.estado = 'resuelto' THEN 1 END) * 100.0 / COUNT(r.id), 2) as tasa_resolucion
          FROM usuarios u
          LEFT JOIN reportes r ON u.id = r.usuario_id
          GROUP BY u.id, u.nombre, u.correo
          HAVING total_reportes > 0
          ORDER BY total_reportes DESC
          LIMIT 20
        `, { type: QueryTypes.SELECT }),

        // Top ubicaciones
        sequelize.query(`
          SELECT 
            ubicacion,
            COUNT(*) as total_reportes,
            COUNT(CASE WHEN estado = 'resuelto' THEN 1 END) as resueltos,
            COUNT(DISTINCT usuario_id) as usuarios_diferentes
          FROM reportes 
          GROUP BY ubicacion
          ORDER BY total_reportes DESC
          LIMIT 15
        `, { type: QueryTypes.SELECT }),

        // Top tipos de problemas
        sequelize.query(`
          SELECT 
            tp.descripcion,
            COUNT(r.id) as total_reportes,
            COUNT(CASE WHEN r.estado = 'resuelto' THEN 1 END) as resueltos,
            ROUND(AVG(DATEDIFF(
              CASE WHEN r.estado = 'resuelto' THEN NOW() ELSE NULL END,
              r.fecha_reporte
            )), 2) as promedio_dias_resolucion
          FROM tipo_problemas tp
          LEFT JOIN reportes r ON tp.id = r.tipo_problema_id
          GROUP BY tp.id, tp.descripcion
          ORDER BY total_reportes DESC
        `, { type: QueryTypes.SELECT }),

        // Usuarios más activos (con comentarios y reacciones)
        sequelize.query(`
          SELECT 
            u.id,
            u.nombre,
            COUNT(DISTINCT r.id) as total_reportes,
            COUNT(DISTINCT c.id) as total_comentarios,
            COUNT(DISTINCT re.id) as total_reacciones,
            (COUNT(DISTINCT r.id) + COUNT(DISTINCT c.id) + COUNT(DISTINCT re.id)) as actividad_total
          FROM usuarios u
          LEFT JOIN reportes r ON u.id = r.usuario_id
          LEFT JOIN comentarios c ON u.id = c.usuario_id
          LEFT JOIN reacciones re ON u.id = re.usuario_id
          GROUP BY u.id, u.nombre
          HAVING actividad_total > 0
          ORDER BY actividad_total DESC
          LIMIT 15
        `, { type: QueryTypes.SELECT }),

        // Reportes con más engagement
        sequelize.query(`
          SELECT 
            r.id,
            r.descripcion,
            u.nombre as usuario,
            tp.descripcion as tipo,
            COUNT(DISTINCT c.id) as total_comentarios,
            COUNT(DISTINCT re.id) as total_reacciones,
            (COUNT(DISTINCT c.id) + COUNT(DISTINCT re.id)) as engagement_total
          FROM reportes r
          JOIN usuarios u ON r.usuario_id = u.id
          JOIN tipo_problemas tp ON r.tipo_problema_id = tp.id
          LEFT JOIN comentarios c ON r.id = c.reporte_id
          LEFT JOIN reacciones re ON r.id = re.reporte_id
          GROUP BY r.id, r.descripcion, u.nombre, tp.descripcion
          HAVING engagement_total > 0
          ORDER BY engagement_total DESC
          LIMIT 20
        `, { type: QueryTypes.SELECT })
      ]);

      res.json({
        topUsuarios,
        topUbicaciones,
        topTiposProblemas,
        usuariosMasActivos,
        reportesMasEngagement,
        fechaGeneracion: new Date().toISOString()
      });

    } catch (error) {
      console.error('❌ [REPORTES] Error en rankings:', error);
      res.status(500).json({ mensaje: 'Error al generar rankings', error: (error as any).message });
    }
  },

  // 📍 INFORME GEOGRÁFICO
  async geografico(req: AuthRequest, res: Response) {
    try {
      console.log('🔍 [REPORTES] Generando informe geográfico...');
      console.log('🔑 [REPORTES] Admin autenticado:', req.usuario?.id);

      const [
        reportesPorRegion,
        coordenadasHotspots,
        densidadPorArea
      ] = await Promise.all([
        // Reportes agrupados por región/zona
        sequelize.query(`
          SELECT 
            SUBSTRING_INDEX(ubicacion, ',', 1) as zona,
            COUNT(*) as total_reportes,
            COUNT(CASE WHEN estado = 'resuelto' THEN 1 END) as resueltos,
            COUNT(DISTINCT tipo_problema_id) as tipos_diferentes
          FROM reportes 
          WHERE ubicacion IS NOT NULL AND ubicacion != ''
          GROUP BY SUBSTRING_INDEX(ubicacion, ',', 1)
          ORDER BY total_reportes DESC
          LIMIT 30
        `, { type: QueryTypes.SELECT }),

        // Puntos calientes (coordenadas con más reportes)
        sequelize.query(`
          SELECT 
            latitud,
            longitud,
            ubicacion,
            COUNT(*) as total_reportes,
            tp.descripcion as tipo_principal
          FROM reportes r
          JOIN tipo_problemas tp ON r.tipo_problema_id = tp.id
          WHERE latitud IS NOT NULL AND longitud IS NOT NULL
          GROUP BY latitud, longitud, ubicacion, tp.descripcion
          ORDER BY total_reportes DESC
          LIMIT 50
        `, { type: QueryTypes.SELECT }),

        // Densidad por área aproximada
        sequelize.query(`
          SELECT 
            ROUND(latitud, 3) as lat_area,
            ROUND(longitud, 3) as lng_area,
            COUNT(*) as densidad,
            COUNT(DISTINCT usuario_id) as usuarios_unicos
          FROM reportes 
          WHERE latitud IS NOT NULL AND longitud IS NOT NULL
          GROUP BY ROUND(latitud, 3), ROUND(longitud, 3)
          HAVING densidad >= 2
          ORDER BY densidad DESC
          LIMIT 100
        `, { type: QueryTypes.SELECT })
      ]);

      res.json({
        reportesPorRegion,
        coordenadasHotspots,
        densidadPorArea,
        fechaGeneracion: new Date().toISOString()
      });

    } catch (error) {
      console.error('❌ [REPORTES] Error en informe geográfico:', error);
      res.status(500).json({ mensaje: 'Error al generar informe geográfico', error: (error as any).message });
    }
  },

  // 📋 INFORME PERSONALIZADO CON FILTROS
  async personalizado(req: AuthRequest, res: Response) {
    try {
      const {
        fechaInicio,
        fechaFin,
        tipoProblema,
        estado,
        ubicacion,
        usuarioId,
        incluirComentarios = false,
        incluirReacciones = false,
        formato = 'json'
      } = req.query;

      console.log('🔍 [REPORTES] Generando informe personalizado con filtros:', req.query);
      console.log('🔑 [REPORTES] Admin autenticado:', req.usuario?.id);

      let whereConditions = ['1=1'];
      
      if (fechaInicio) whereConditions.push(`r.fecha_reporte >= '${fechaInicio}'`);
      if (fechaFin) whereConditions.push(`r.fecha_reporte <= '${fechaFin}'`);
      if (tipoProblema) whereConditions.push(`r.tipo_problema_id = ${tipoProblema}`);
      if (estado) whereConditions.push(`r.estado = '${estado}'`);
      if (ubicacion) whereConditions.push(`r.ubicacion LIKE '%${ubicacion}%'`);
      if (usuarioId) whereConditions.push(`r.usuario_id = ${usuarioId}`);

      const whereClause = whereConditions.join(' AND ');

      // Query principal
      let selectFields = `
        r.id,
        r.descripcion,
        r.ubicacion,
        r.latitud,
        r.longitud,
        r.estado,
        r.fecha_reporte,
        u.nombre as usuario_nombre,
        u.correo as usuario_correo,
        tp.descripcion as tipo_problema
      `;

      let joinTables = `
        FROM reportes r
        JOIN usuarios u ON r.usuario_id = u.id
        JOIN tipo_problemas tp ON r.tipo_problema_id = tp.id
      `;

      if (incluirComentarios === 'true') {
        selectFields += `, COUNT(DISTINCT c.id) as total_comentarios`;
        joinTables += ` LEFT JOIN comentarios c ON r.id = c.reporte_id`;
      }

      if (incluirReacciones === 'true') {
        selectFields += `, COUNT(DISTINCT re.id) as total_reacciones`;
        joinTables += ` LEFT JOIN reacciones re ON r.id = re.reporte_id`;
      }

      const reportes = await sequelize.query(`
        SELECT ${selectFields}
        ${joinTables}
        WHERE ${whereClause}
        GROUP BY r.id, r.descripcion, r.ubicacion, r.latitud, r.longitud, r.estado, r.fecha_reporte, u.nombre, u.correo, tp.descripcion
        ORDER BY r.fecha_reporte DESC
        LIMIT 1000
      `, { type: QueryTypes.SELECT });

      // Estadísticas del conjunto filtrado
      const estadisticasFiltro = await sequelize.query(`
        SELECT 
          COUNT(*) as total_reportes,
          COUNT(CASE WHEN r.estado = 'pendiente' THEN 1 END) as pendientes,
          COUNT(CASE WHEN r.estado = 'en_proceso' THEN 1 END) as en_proceso,
          COUNT(CASE WHEN r.estado = 'resuelto' THEN 1 END) as resueltos,
          COUNT(CASE WHEN r.estado = 'rechazado' THEN 1 END) as rechazados,
          COUNT(DISTINCT r.usuario_id) as usuarios_unicos,
          COUNT(DISTINCT r.tipo_problema_id) as tipos_unicos
        ${joinTables}
        WHERE ${whereClause}
      `, { type: QueryTypes.SELECT });

      const resultado = {
        filtros: req.query,
        estadisticas: estadisticasFiltro[0],
        reportes,
        totalResultados: reportes.length,
        fechaGeneracion: new Date().toISOString()
      };

      if (formato === 'csv') {
        // Generar CSV
        const csv = [
          Object.keys(reportes[0] || {}).join(','),
          ...reportes.map(r => Object.values(r).map(v => `"${v}"`).join(','))
        ].join('\n');
        
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=reporte_personalizado.csv');
        res.send(csv);
      } else {
        res.json(resultado);
      }

    } catch (error) {
      console.error('❌ [REPORTES] Error en informe personalizado:', error);
      res.status(500).json({ mensaje: 'Error al generar informe personalizado', error: (error as any).message });
    }
  }
};
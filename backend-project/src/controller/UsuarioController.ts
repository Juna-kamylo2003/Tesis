import { Response } from 'express';
import Usuario from '../model/Usuario';
import Rol from '../model/Rol';
import Bitacora from '../model/Bitacora';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import { AuthRequest } from '../middlewares/auth';

export const UsuarioController = {
  
  async crear(req: AuthRequest, res: Response) {
  try {
    const password = req.body.password?.toString();
    if (!password) {
      return res.status(400).json({ mensaje: 'La contraseña es obligatoria' });
    }
    const hash = await bcrypt.hash(password, 10);
    const rol_id = req.body.rol_id || 1;

    let foto = undefined;
    if (req.file) {
      foto = path.join('img', req.file.filename).replace(/\\/g, '/');
    }

    const nuevoUsuario = await Usuario.create({
      nombre: req.body.nombre,
      correo: req.body.correo,
      contraseña: hash,
      rol_id,
      foto
    });
    const { contraseña: _, ...usuarioSinContraseña } = nuevoUsuario.get({ plain: true });

    // Registrar en bitácora (usa el nuevo usuario si no hay usuario autenticado)
    await Bitacora.create({
      usuario_id: req.usuario?.id || nuevoUsuario.id,
      rol_id: req.usuario?.rol_id || nuevoUsuario.rol_id,
      accion: 'crear_usuario',
      entidad: 'usuario',
      entidad_id: nuevoUsuario.id,
      descripcion: `Creó el usuario con id ${nuevoUsuario.id}`,
      ip: req.ip
    });

    res.status(201).json(usuarioSinContraseña);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear el usuario', error });
  }
},

  async login(req: AuthRequest, res: Response) {
    try {
      const { correo, contraseña } = req.body;
      // Incluye el rol en la consulta
      const usuario = await Usuario.findOne({ 
        where: { correo },
        include: [{ model: Rol, as: 'rol' }]
      });
      if (!usuario) return res.status(401).json({ mensaje: 'Credenciales inválidas' });

      const valido = await bcrypt.compare(contraseña, usuario.contraseña);
      if (!valido) return res.status(401).json({ mensaje: 'Credenciales inválidas' });

      // Generar token JWT
      const token = jwt.sign(
        { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol?.nombre },
        'secreto_super_seguro',
        { expiresIn: '1d' }
      );

      const { contraseña: _, ...usuarioSinContraseña } = usuario.get({ plain: true });

      // Registrar en bitácora
      await Bitacora.create({
        usuario_id: usuario.id,
        rol_id: usuario.rol_id,
        accion: 'login',
        entidad: 'usuario',
        entidad_id: usuario.id,
        descripcion: `Inicio de sesión`,
        ip: req.ip
      });

      res.json({
        usuario: {
          ...usuarioSinContraseña,
          rol: usuario.rol ? usuario.rol.nombre : undefined
        },
        token
      });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error en login', error });
    }
  },

// ...existing code...

async listar(req: AuthRequest, res: Response) {
  try {
    console.log('🔍 [BACKEND] Listando usuarios...');
    console.log('🔑 [BACKEND] Usuario autenticado:', req.usuario?.id);
    
    const usuarios = await Usuario.findAll({ 
      include: [{ model: Rol, as: 'rol' }],
      order: [['id', 'ASC']] // Ordenar por ID
    });
    
    console.log(`📊 [BACKEND] ${usuarios.length} usuarios encontrados`);
    
    const usuariosSinPassword = usuarios.map(u => {
      const { contraseña, ...rest } = u.get({ plain: true });
      return rest;
    });

    console.log('✅ [BACKEND] Enviando respuesta:', usuariosSinPassword.slice(0, 2)); // Solo los primeros 2 para debug

    // Registrar en bitácora
    if (req.usuario) {
      await Bitacora.create({
        usuario_id: req.usuario.id,
        rol_id: req.usuario.rol_id,
        accion: 'listar_usuarios',
        entidad: 'usuario',
        descripcion: `Listó todos los usuarios`,
        ip: req.ip
      });
    }

    // ✅ RESPUESTA CONSISTENTE
    res.json({
      success: true,
      data: usuariosSinPassword,
      total: usuariosSinPassword.length
    });
    
  } catch (error) {
    console.error('❌ [BACKEND] Error listando usuarios:', error);
    res.status(500).json({ 
      success: false,
      mensaje: 'Error al obtener usuarios', 
      error: error instanceof Error ? error.message : String(error)
    });
  }
},

// ...existing code...

  async buscarPorId(req: AuthRequest, res: Response) {
    try {
      const usuario = await Usuario.findByPk(req.params.id, { include: [{ model: Rol, as: 'rol' }] });
      if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });

      // Registrar en bitácora
      if (req.usuario) {
        await Bitacora.create({
          usuario_id: req.usuario.id,
          rol_id: req.usuario.rol_id,
          accion: 'buscar_usuario',
          entidad: 'usuario',
          entidad_id: usuario.id,
          descripcion: `Buscó el usuario con id ${usuario.id}`,
          ip: req.ip
        });
      }

      const { contraseña, ...rest } = usuario.get({ plain: true });
      res.json(rest);
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al buscar el usuario', error });
    }
  },

  async eliminar(req: AuthRequest, res: Response) {
    try {
      const eliminado = await Usuario.destroy({ where: { id: req.params.id } });

      // Registrar en bitácora
      if (req.usuario) {
        await Bitacora.create({
          usuario_id: req.usuario.id,
          rol_id: req.usuario.rol_id,
          accion: 'eliminar_usuario',
          entidad: 'usuario',
          entidad_id: Number(req.params.id),
          descripcion: `Eliminó el usuario con id ${req.params.id}`,
          ip: req.ip
        });
      }

      res.json({ mensaje: eliminado ? 'Usuario eliminado' : 'Usuario no encontrado' });
    } catch (error) {
  console.error(error); // <-- Esto mostrará el error real en la terminal
  res.status(500).json({ mensaje: 'Error al eliminar el usuario', error });
}
  },

  async actualizar(req: AuthRequest, res: Response) {
    try {
      const actualizado = await Usuario.update(req.body, { where: { id: req.params.id } });

      // Registrar en bitácora
      if (req.usuario) {
        await Bitacora.create({
          usuario_id: req.usuario.id,
          rol_id: req.usuario.rol_id,
          accion: 'actualizar_usuario',
          entidad: 'usuario',
          entidad_id: Number(req.params.id),
          descripcion: `Actualizó el usuario con id ${req.params.id}`,
          ip: req.ip
        });
      }

      res.json({ mensaje: actualizado[0] ? 'Usuario actualizado' : 'Usuario no encontrado' });
    } catch (error) {
      res.status(500).json({ mensaje: 'Error al actualizar el usuario', error });
    }
  },
};
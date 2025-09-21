import React, { createContext, useContext, useState, useCallback } from 'react';
import { getUsuarios } from '../services/usuarioService'; // Asegúrate de que la ruta sea correcta

const UserContext = createContext();

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers debe usarse dentro de UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastFetch, setLastFetch] = useState(null);

  const cargarUsuarios = useCallback(async (forzar = false) => {
    // Si ya tenemos datos y no es forzado, no cargar de nuevo
    if (!forzar && usuarios.length > 0 && lastFetch && (Date.now() - lastFetch < 30000)) {
      console.log('🔄 [USER-CONTEXT] Usando datos en caché');
      return usuarios;
    }

    console.log('🔍 [USER-CONTEXT] Cargando usuarios...');
    setLoading(true);
    setError('');
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No hay token de autenticación');
      }

      const data = await getUsuarios(token);
      
      if (!Array.isArray(data)) {
        throw new Error('Formato de datos inválido');
      }

      // Procesar usuarios
      const usuariosLimpios = data.map((u, idx) => ({
        id: u.id || idx,
        nombre: u.nombre || 'Sin nombre',
        correo: u.correo || 'sin-correo@local.com',
        rol_id: Number(u.rol_id) || 1,
        rol: { 
          nombre: Number(u.rol_id) === 2 ? 'admin' : 'usuario' 
        },
        creado_en: u.creado_en || new Date().toISOString(),
        foto: u.foto || null,
        _key: `user_${u.id || idx}_${idx}`
      }));
      
      console.log(`✅ [USER-CONTEXT] ${usuariosLimpios.length} usuarios cargados`);
      setUsuarios(usuariosLimpios);
      setLastFetch(Date.now());
      return usuariosLimpios;
      
    } catch (err) {
      console.error('❌ [USER-CONTEXT] Error:', err.message);
      setError(err.message);
      setUsuarios([]);
      return [];
    } finally {
      setLoading(false);
    }
  }, [usuarios.length, lastFetch]);

  const estadisticas = {
    total: usuarios.length,
    admins: usuarios.filter(u => u.rol?.nombre === 'admin').length,
    regulares: usuarios.filter(u => u.rol?.nombre === 'usuario').length
  };

  const value = {
    usuarios,
    loading,
    error,
    estadisticas,
    cargarUsuarios,
    setUsuarios // Para actualizar después de editar/eliminar
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
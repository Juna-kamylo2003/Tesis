import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

// Configurar interceptor para logs
axios.interceptors.request.use(
  (config) => {
    console.log(`🚀 [REQUEST] ${config.method?.toUpperCase()} ${config.url}`);
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('❌ [REQUEST ERROR]:', error);
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  (response) => {
    console.log(`✅ [RESPONSE] ${response.status} ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error('❌ [RESPONSE ERROR]:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export const registrarUsuario = async (usuario, esFormData = false) => {
  try {
    const config = esFormData ? {
      headers: { 'Content-Type': 'multipart/form-data' }
    } : {};
    const res = await axios.post(`${API_URL}/usuarios`, usuario, config);
    return res.data;
  } catch (error) {
    console.error('Error registrando usuario:', error);
    throw error;
  }
};

export const loginUsuario = async (correo, contraseña) => {
  try {
    const res = await axios.post(`${API_URL}/usuarios/login`, { correo, contraseña });
    return res.data;
  } catch (error) {
    console.error('Error en login:', error);
    throw error;
  }
};

// FUNCIÓN ROBUSTA PARA OBTENER USUARIOS
export const getUsuarios = async (token) => {
  try {
    console.log('🔍 [SERVICE] Obteniendo usuarios...');
    if (!token) throw new Error('Token de autenticación requerido');

    const response = await axios.get(`${API_URL}/usuarios`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    // Validar respuesta
    let usuarios = [];
    const data = response.data;

    // Formato { success: true, data: [...] }
    if (data.success && Array.isArray(data.data)) {
      usuarios = data.data;
    }
    // Formato { data: [...] }
    else if (Array.isArray(data.data)) {
      usuarios = data.data;
    }
    // Formato array directo
    else if (Array.isArray(data)) {
      usuarios = data;
    }
    // Formato { usuarios: [...] }
    else if (Array.isArray(data.usuarios)) {
      usuarios = data.usuarios;
    }
    // Buscar cualquier array en las claves
    else {
      const keys = Object.keys(data);
      for (const key of keys) {
        if (Array.isArray(data[key])) {
          usuarios = data[key];
          break;
        }
      }
    }

    // Validar array final
    if (!Array.isArray(usuarios)) {
      console.error('❌ [SERVICE] usuarios no es un array:', typeof usuarios);
      return [];
    }
    if (usuarios.length === 0) {
      console.warn('⚠️ [SERVICE] Array de usuarios está vacío');
      return [];
    }

    // Validar estructura mínima
    const usuariosValidos = usuarios.filter(u => u && typeof u === 'object' && u.id);

    if (usuariosValidos.length === 0) {
      console.warn('⚠️ [SERVICE] Ningún usuario válido encontrado');
      return [];
    }

    return usuariosValidos;

  } catch (error) {
    console.error('❌ [SERVICE] Error completo:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/login';
      throw new Error('Sesión expirada');
    }
    if (error.response?.status === 403) {
      throw new Error('No tienes permisos para ver los usuarios');
    }
    throw new Error(error.response?.data?.mensaje || error.message || 'Error al cargar usuarios');
  }
};

export const eliminarUsuario = async (id, token) => {
  try {
    const response = await axios.delete(`${API_URL}/usuarios/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error('❌ [SERVICE] Error eliminando usuario:', error);
    throw error;
  }
};

export const actualizarUsuario = async (id, data, token) => {
  try {
    const response = await axios.put(`${API_URL}/usuarios/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error('❌ [SERVICE] Error actualizando usuario:', error);
    throw error;
  }
};
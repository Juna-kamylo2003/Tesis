import axios from 'axios';

const API_URL = 'http://localhost:3000/api/reportes';

export const getReportes = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error al obtener los reportes:', error);
    throw error;
  }
};

export const getReportesPorUsuario = async (usuarioId) => {
  const token = localStorage.getItem('token');
  const response = await axios.get(`${API_URL}/usuario/${usuarioId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const crearReporte = async (reporteData) => {
  const token = localStorage.getItem('token');
  const response = await axios.post(API_URL, reporteData, {
    headers: { 
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export const actualizarReporte = async (id, data) => {
  const token = localStorage.getItem('token');
  const response = await axios.put(`${API_URL}/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const eliminarReporte = async (id) => {
  const token = localStorage.getItem('token');
  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

// Estadísticas
export const getEstadisticasGenerales = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}/estadisticas/generales`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.mensaje || 'Error al obtener estadísticas');
  }
};

export const getInformeActividad = async (filtros = {}) => {
  try {
    const token = localStorage.getItem('token');
    const params = new URLSearchParams(filtros);
    const response = await axios.get(`${API_URL}/estadisticas/actividad?${params}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.mensaje || 'Error al obtener informe de actividad');
  }
};

export const getTopRankings = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}/estadisticas/rankings`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.mensaje || 'Error al obtener rankings');
  }
};

export const getInformeGeografico = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}/estadisticas/geografico`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.mensaje || 'Error al obtener informe geográfico');
  }
};

export const getInformePersonalizado = async (filtros = {}) => {
  try {
    const token = localStorage.getItem('token');
    const params = new URLSearchParams(filtros);
    const response = await axios.get(`${API_URL}/estadisticas/personalizado?${params}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.mensaje || 'Error al generar informe personalizado');
  }
};
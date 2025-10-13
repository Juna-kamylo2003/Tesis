import axios from 'axios';
const API = 'http://localhost:3000/api/estadisticas-vivo';

// Servicio robusto con log
export const getEstadisticasGenerales = async () => {
  try {
    const res = await axios.get(`${API}/generales`);
    console.log('[Service] Respuesta estadísticas:', res.data);
    return res.data;
  } catch (error) {
    console.error('[Service] Error en estadísticas:', error);
    throw error;
  }
};

// Otros servicios (sin cambios, pero puedes agregar logs si lo necesitas)
export const getEstadisticasPorTipo = async (filtros = {}) => {
  const params = new URLSearchParams(filtros);
  return (await axios.get(`${API}/por-tipo?${params}`)).data;
};
export const getEstadisticasPorUsuario = async (filtros = {}) => {
  const params = new URLSearchParams(filtros);
  return (await axios.get(`${API}/por-usuario?${params}`)).data;
};
export const getEstadisticasPorUbicacion = async () => (await axios.get(`${API}/por-ubicacion`)).data;
export const getEstadisticasPorFecha = async (filtros = {}) => {
  const params = new URLSearchParams(filtros);
  return (await axios.get(`${API}/por-fecha?${params}`)).data;
};
export const getEstadisticasConFiltros = async (filtros = {}) => {
  const params = new URLSearchParams(filtros);
  return (await axios.get(`${API}/con-filtros?${params}`)).data;
};
export const getTopUsuarios = async () => (await axios.get(`${API}/top-usuarios`)).data;
export const getEstadisticasPorHora = async () => (await axios.get(`${API}/por-hora`)).data;
export const getEstadisticasTipoYFecha = async (filtros = {}) => {
  const params = new URLSearchParams(filtros);
  return (await axios.get(`${API}/tipo-y-fecha?${params}`)).data;
};
export const getEstadisticasUsuarioYTipo = async () => (await axios.get(`${API}/usuario-y-tipo`)).data;
export const getPromedioReportes = async () => (await axios.get(`${API}/promedio-reportes`)).data;
export const getReportesMasComentarios = async () => (await axios.get(`${API}/reportes-mas-comentarios`)).data;
export const getReportesMasReacciones = async () => (await axios.get(`${API}/reportes-mas-reacciones`)).data;
export const getUsuariosMasActivos = async () => (await axios.get(`${API}/usuarios-mas-activos`)).data;


// Agregar al final del archivo
export const getMapaCalor = async (filtros = {}) => {
  try {
    const params = new URLSearchParams();
    
    // Si hay filtros de estado, los enviamos
    if (filtros.estados && filtros.estados.length > 0) {
      params.append('estados', filtros.estados.join(','));
    }
    
    const url = `${API}/mapa-calor${params.toString() ? '?' + params.toString() : ''}`;
    const response = await axios.get(url);
    
    console.log('[Service] Mapa de calor:', response.data);
    return response.data;
  } catch (error) {
    console.error('[Service] Error en mapa de calor:', error);
    throw error;
  }
};
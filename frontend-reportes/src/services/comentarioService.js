import axios from 'axios';

const API_URL = 'http://localhost:3000/api/comentarios';

export const getComentariosPorReporte = async (reporteId) => {
  const res = await axios.get(`${API_URL}/reporte/${reporteId}`);
  return res.data;
};

export const crearComentario = async (comentario) => {
  const res = await axios.post(API_URL, comentario);
  return res.data;
};
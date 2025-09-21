import axios from 'axios';

const API_URL = 'http://localhost:3000/api/reacciones';

export const crearReaccion = async (reaccion) => {
  const res = await axios.post(API_URL, reaccion);
  return res.data;
};

export const eliminarReaccion = async (reaccion) => {
  const res = await axios.delete(API_URL, { data: reaccion });
  return res.data;
};

export const getReaccionesPorReporte = async (reporteId) => {
  const res = await axios.get(`${API_URL}/reporte/${reporteId}`);
  return res.data;
};
import axios from 'axios';
const API_URL = 'http://localhost:3000/api/estadisticas';

export const getEstadisticas = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};
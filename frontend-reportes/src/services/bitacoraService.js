import axios from 'axios';

const API_URL = 'http://localhost:3000/api/bitacora';

export const getBitacora = async () => {
  try {
    console.log('🔄 [BITÁCORA SERVICE] Solicitando datos...');
    const response = await axios.get(API_URL);
    console.log('✅ [BITÁCORA SERVICE] Respuesta recibida:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ [BITÁCORA SERVICE] Error:', error);
    
    // Manejo de errores más específico
    if (error.response) {
      // El servidor respondió con un error
      throw new Error(`Error ${error.response.status}: ${error.response.data?.message || 'Error del servidor'}`);
    } else if (error.request) {
      // No hubo respuesta del servidor
      throw new Error('No se pudo conectar con el servidor');
    } else {
      // Error en la configuración de la petición
      throw new Error('Error en la configuración de la petición');
    }
  }
};

// Función adicional para crear registros de bitácora
export const createBitacora = async (accionData) => {
  try {
    const response = await axios.post(API_URL, accionData);
    return response.data;
  } catch (error) {
    console.error('❌ [BITÁCORA SERVICE] Error al crear:', error);
    throw error;
  }
};
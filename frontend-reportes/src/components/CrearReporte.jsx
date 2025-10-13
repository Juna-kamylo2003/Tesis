import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import ImageEditor from './ImageEditor';
import './styles/crearReporte.css';

const markerIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

function LocationSelector({ setLatLng }) {
  useMapEvents({
    click(e) {
      setLatLng({ lat: e.latlng.lat, lng: e.latlng.lng });
    }
  });
  return null;
}

const CrearReporte = ({ onReporteCreado }) => {
  const [tipoProblema, setTipoProblema] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [foto, setFoto] = useState(null);
  const [fotoEditada, setFotoEditada] = useState(null); // ← NUEVO: foto procesada
  const [mostrarEditor, setMostrarEditor] = useState(false); // ← NUEVO: controla el editor
  const [latLng, setLatLng] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Simula tipos de problema (puedes cargar desde API)
  const tiposProblema = [
    { id: 1, descripcion: 'Fuga de agua' },
    { id: 2, descripcion: 'Contaminación' },
    { id: 3, descripcion: 'Desbordamiento' },
    { id: 4, descripcion: 'Vertimiento ilegal' }
  ];

  // ← NUEVO: Manejar selección de archivo
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFoto(file);
      setMostrarEditor(true); // Abrir editor automáticamente
    }
  };

  // ← NUEVO: Guardar imagen editada
  const handleImageSave = (editedFile) => {
    setFotoEditada(editedFile);
    setMostrarEditor(false);
  };

  // ← NUEVO: Cancelar edición
  const handleEditorCancel = () => {
    setMostrarEditor(false);
    setFoto(null); // Limpiar selección si cancela
  };

  // ← NUEVO: Quitar imagen
  const handleRemoveImage = () => {
    setFoto(null);
    setFotoEditada(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!tipoProblema || !descripcion || !ubicacion || !latLng) {
      setError('Completa todos los campos y selecciona la ubicación en el mapa.');
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('tipo_problema_id', tipoProblema);
      formData.append('descripcion', descripcion);
      formData.append('ubicacion', ubicacion);
      formData.append('latitud', latLng.lat);
      formData.append('longitud', latLng.lng);
      
      // ← MODIFICADO: usar foto editada si existe
      if (fotoEditada) {
        formData.append('foto', fotoEditada);
      } else if (foto) {
        formData.append('foto', foto);
      }

      // Validación de usuario
      const usuario = JSON.parse(localStorage.getItem('usuario'));
      if (!usuario || !usuario.id) {
        setError('No se pudo obtener el usuario. Por favor, vuelve a iniciar sesión.');
        setLoading(false);
        return;
      }
      formData.append('usuario_id', usuario.id);

      await fetch('http://localhost:3000/api/reportes', {
        method: 'POST',
        body: formData,
      });

      setLoading(false);
      if (onReporteCreado) onReporteCreado();
      alert('Reporte creado exitosamente');
    } catch {
      setError('Error al crear el reporte');
      setLoading(false);
    }
  };

  return (
    <div className="crear-reporte-container">
      <h2>📝 Crear nuevo reporte</h2>
      <form className="crear-reporte-form" onSubmit={handleSubmit}>
        <label>
          Tipo de problema:
          <select value={tipoProblema} onChange={e => setTipoProblema(e.target.value)} required>
            <option value="">Selecciona...</option>
            {tiposProblema.map(tp => (
              <option key={tp.id} value={tp.id}>{tp.descripcion}</option>
            ))}
          </select>
        </label>
        
        <label>
          Descripción:
          <textarea value={descripcion} onChange={e => setDescripcion(e.target.value)} required />
        </label>
        
        <label>
          Ubicación (referencia):
          <input type="text" value={ubicacion} onChange={e => setUbicacion(e.target.value)} required />
        </label>

        {/* ← MODIFICADO: Nueva sección de imagen */}
        <div className="imagen-section">
          <label>Foto (opcional):</label>
          
          {!foto && !fotoEditada && (
            <div className="upload-area">
              <input
                type="file"
                id="foto-input"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <label htmlFor="foto-input" className="upload-btn">
                📷 Seleccionar imagen
              </label>
            </div>
          )}

          {(foto || fotoEditada) && (
            <div className="image-preview-container">
              <img
                src={fotoEditada ? URL.createObjectURL(fotoEditada) : URL.createObjectURL(foto)}
                alt="Vista previa"
                className="image-preview"
              />
              <div className="image-actions">
                {foto && !fotoEditada && (
                  <button
                    type="button"
                    className="btn-edit-image"
                    onClick={() => setMostrarEditor(true)}
                  >
                    ✂️ Editar
                  </button>
                )}
                {fotoEditada && (
                  <button
                    type="button"
                    className="btn-edit-image"
                    onClick={() => setMostrarEditor(true)}
                  >
                    ✏️ Re-editar
                  </button>
                )}
                <button
                  type="button"
                  className="btn-remove-image"
                  onClick={handleRemoveImage}
                >
                  🗑️ Quitar
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mapa-selector">
          <p>Selecciona la ubicación en el mapa:</p>
          <MapContainer center={[3.45, -76.53]} zoom={13} style={{ height: '300px', width: '100%', borderRadius: '12px' }}>
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationSelector setLatLng={setLatLng} />
            {latLng && <Marker position={[latLng.lat, latLng.lng]} icon={markerIcon} />}
          </MapContainer>
          {latLng && (
            <div className="latlng-info">
              <b>Latitud:</b> {latLng.lat.toFixed(6)} &nbsp;
              <b>Longitud:</b> {latLng.lng.toFixed(6)}
            </div>
          )}
        </div>

        {error && <div className="error-msg">{error}</div>}
        
        <button type="submit" className="btn-enviar" disabled={loading}>
          {loading ? 'Enviando...' : 'Crear reporte'}
        </button>
      </form>

      {/* ← NUEVO: Editor de imágenes */}
      {mostrarEditor && foto && (
        <ImageEditor
          originalFile={foto}
          onImageSave={handleImageSave}
          onCancel={handleEditorCancel}
        />
      )}
    </div>
  );
};

export default CrearReporte;
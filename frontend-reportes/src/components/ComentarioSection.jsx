import React, { useEffect, useState } from 'react';
import { getComentariosPorReporte, crearComentario } from '../services/comentarioService';

const ComentarioSection = ({ reporteId, usuarioId }) => {
  const [comentarios, setComentarios] = useState([]);
  const [nuevoComentario, setNuevoComentario] = useState('');
  const [loading, setLoading] = useState(true);

  const cargarComentarios = async () => {
    setLoading(true);
    const data = await getComentariosPorReporte(reporteId);
    setComentarios(data);
    setLoading(false);
  };

  useEffect(() => {
    cargarComentarios();
    // eslint-disable-next-line
  }, [reporteId]);

  const handleEnviar = async (e) => {
    e.preventDefault();
    if (!nuevoComentario.trim()) return;
    await crearComentario({
      contenido: nuevoComentario,
      usuario_id: usuarioId,
      reporte_id: reporteId
    });
    setNuevoComentario('');
    cargarComentarios();
  };

  return (
    <div className="mt-3">
      {usuarioId ? (
        <form onSubmit={handleEnviar} className="mb-2 d-flex gap-2">
          <input
            className="form-control"
            placeholder="Escribe un comentario..."
            value={nuevoComentario}
            onChange={e => setNuevoComentario(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">Enviar</button>
        </form>
      ) : (
        <div className="alert alert-warning p-2 mb-2">
          Inicia sesión para comentar.
        </div>
      )}
      {loading ? (
        <div className="text-muted">Cargando comentarios...</div>
      ) : (
        <ul className="list-group">
          {comentarios.map(com => (
            <li key={com.id} className="list-group-item py-1 px-2">
              <span style={{ color: '#00bcd4', fontWeight: 500 }}>{com.usuario?.nombre}:</span> {com.contenido}
              <span className="text-muted float-end" style={{ fontSize: '0.85em' }}>
                {new Date(com.fecha).toLocaleString()}
              </span>
            </li>
          ))}
          {comentarios.length === 0 && (
            <li className="list-group-item text-muted">Sé el primero en comentar.</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default ComentarioSection;
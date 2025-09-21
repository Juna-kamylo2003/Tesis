import React, { useState, useEffect } from 'react';
import ComentarioSection from './ComentarioSection';
import { crearReaccion, eliminarReaccion, getReaccionesPorReporte } from '../services/reaccionService';
import './ReporteCard.css';

const ReporteCard = ({ reporte, usuario, onLoginClick, onEliminar, esPropio }) => {
  const {
    id,
    descripcion,
    ubicacion,
    foto,
    fecha_reporte,
    tipoProblema,
    usuario: usuarioReporte,
  } = reporte;

  const fotoUrl = foto ? `http://localhost:3000/${foto}` : null;
  const [mostrarComentarios, setMostrarComentarios] = useState(false);

  // Estado para likes
  const [likes, setLikes] = useState(0);
  const [usuarioLike, setUsuarioLike] = useState(false);

  // Cargar likes al montar
  useEffect(() => {
    const cargarLikes = async () => {
      const reacciones = await getReaccionesPorReporte(id);
      setLikes(reacciones.filter(r => r.tipo === 'like').length);
      if (usuario) {
        setUsuarioLike(reacciones.some(r => r.tipo === 'like' && r.usuario_id === usuario.id));
      } else {
        setUsuarioLike(false);
      }
    };
    cargarLikes();
  }, [id, usuario]);

  // Manejar like
  const handleLike = async () => {
    if (!usuario) {
      if (onLoginClick) onLoginClick();
      return;
    }
    if (usuarioLike) {
      await eliminarReaccion({ usuario_id: usuario.id, reporte_id: id, tipo: 'like' });
    } else {
      await crearReaccion({ usuario_id: usuario.id, reporte_id: id, tipo: 'like' });
    }
    // Recargar likes
    const reacciones = await getReaccionesPorReporte(id);
    setLikes(reacciones.filter(r => r.tipo === 'like').length);
    setUsuarioLike(reacciones.some(r => r.tipo === 'like' && r.usuario_id === usuario.id));
  };

  return (
    <div className="card shadow-sm mb-4 position-relative">
      {/* Botón eliminar solo si esPropio */}
      {esPropio && (
        <button
          className="btn btn-link p-0 position-absolute top-0 end-0 m-2"
          style={{ color: '#dc3545' }}
          title="Eliminar reporte"
          onClick={onEliminar}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
            <path d="M5.5 5.5a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5zm2.5.5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0v-6zm2 .5a.5.5 0 0 1 .5-.5.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6z"/>
            <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1H14a1 1 0 0 1 1 1v1zm-1-1V2H2v1h12zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118z"/>
          </svg>
        </button>
      )}
      {fotoUrl && (
        <img src={fotoUrl} className="card-img-top" alt="Foto del reporte" />
      )}
      <div className="card-body">
        <span className="badge-water mb-2">
          💧 {tipoProblema?.descripcion}
        </span>
        <h5 className="card-title">{descripcion}</h5>
        <p className="card-text mb-1">
          <span style={{ color: '#00bcd4', fontWeight: 500 }}>
            {usuarioReporte?.foto ? (
              <img
                src={`http://localhost:3000/${usuarioReporte.foto}`}
                alt="user"
                style={{ width: 28, height: 28, marginRight: 8, verticalAlign: 'middle', borderRadius: '50%', objectFit: 'cover', border: '2px solid #00bcd4' }}
              />
            ) : (
              <img
                src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png"
                alt="user"
                style={{ width: 20, marginRight: 6, verticalAlign: 'middle' }}
              />
            )}
            {usuarioReporte?.nombre}
          </span>
        </p>
        <p className="card-text mb-1">
          <strong>Ubicación:</strong> {ubicacion}
        </p>
        <p className="card-text mb-2">
          <strong>Fecha:</strong> {new Date(fecha_reporte).toLocaleString()}
        </p>
        <div className="d-flex gap-2 mb-2 align-items-center">
          <button
            className={`btn btn-outline-primary btn-sm${usuarioLike ? ' active' : ''}`}
            onClick={handleLike}
          >
            👍 Me gusta {likes > 0 && <span>({likes})</span>}
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => {
              if (usuario) setMostrarComentarios(v => !v);
              else if (onLoginClick) onLoginClick();
            }}
            type="button"
          >
            💬 Comentarios
          </button>
        </div>
        {mostrarComentarios && usuario && (
          <ComentarioSection reporteId={id} usuarioId={usuario.id} />
        )}
        {!usuario && mostrarComentarios && (
          <div className="alert alert-warning mt-2 p-2">
            Debes <button className="btn btn-link p-0" onClick={onLoginClick}>iniciar sesión</button> para comentar.
          </div>
        )}
      </div>
    </div>
  );
};

export default ReporteCard;
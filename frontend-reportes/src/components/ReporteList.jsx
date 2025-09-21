import React, { useEffect, useState } from 'react';
import { getReportes } from '../services/reporteService';
import ReporteCard from './ReporteCard';
import CrearReporte from './CrearReporte'; // importa el componente

const ReporteList = ({ usuario, onLoginClick }) => {
  const [reportes, setReportes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarCrear, setMostrarCrear] = useState(false);

  // Filtros
  const [tipoFiltro, setTipoFiltro] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [fechaFiltro, setFechaFiltro] = useState('');

  // Obtener tipos de problema únicos para el filtro
  const tiposProblema = Array.from(
    new Set(reportes.map(r => r.tipoProblema?.descripcion).filter(Boolean))
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const datos = await getReportes();
        setReportes(datos);
      } catch {
        setError('No se pudieron cargar los reportes.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="text-center mt-4">Cargando reportes...</p>;
  if (error) return <p className="text-danger text-center">{error}</p>;

  if (mostrarCrear) {
  return (
    <CrearReporte
      onReporteCreado={() => {
        setMostrarCrear(false);
        window.location.reload(); // o recarga los reportes con setReportes
      }}
    />
  );
};

  // Filtrar reportes
  const reportesFiltrados = reportes.filter((reporte) => {
    const coincideTipo = tipoFiltro ? reporte.tipoProblema?.descripcion === tipoFiltro : true;
    const coincideBusqueda = busqueda
      ? (
          reporte.descripcion?.toLowerCase().includes(busqueda.toLowerCase()) ||
          reporte.ubicacion?.toLowerCase().includes(busqueda.toLowerCase())
        )
      : true;
    const coincideFecha = fechaFiltro
      ? new Date(reporte.fecha_reporte).toISOString().slice(0, 10) === fechaFiltro
      : true;
    return coincideTipo && coincideBusqueda && coincideFecha;
  });

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">📰 Últimos Reportes</h2>
      <div className="mb-3 d-flex flex-wrap gap-2 justify-content-between align-items-center">
        <div className="d-flex flex-wrap gap-2">
          <select
            className="form-select d-inline-block w-auto"
            value={tipoFiltro}
            onChange={e => setTipoFiltro(e.target.value)}
          >
            <option value="">Todos los tipos</option>
            {tiposProblema.map(tipo => (
              <option key={tipo} value={tipo}>{tipo}</option>
            ))}
          </select>
          <input
            type="text"
            className="form-control d-inline-block w-auto"
            placeholder="Buscar por ubicación o palabra clave"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            style={{ minWidth: 220 }}
          />
          <input
            type="date"
            className="form-control d-inline-block w-auto"
            value={fechaFiltro}
            onChange={e => setFechaFiltro(e.target.value)}
          />
        </div>
        <button
  className="btn btn-primary"
  disabled={!usuario}
  onClick={() => {
    if (!usuario && onLoginClick) onLoginClick();
    else setMostrarCrear(true);
  }}
>
  + Nuevo Reporte
</button>

      </div>
      <div className="row justify-content-center">
        <div className="col-md-8">
          {reportesFiltrados.map((reporte) => (
            <ReporteCard
              key={reporte.id}
              reporte={reporte}
              usuario={usuario}
              onLoginClick={onLoginClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReporteList;
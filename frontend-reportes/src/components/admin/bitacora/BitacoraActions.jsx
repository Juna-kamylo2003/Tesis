import React, { useState } from 'react';
import '../../styles/bitacora/bitacoraActions.css';

const BitacoraActions = ({ 
  accion, 
  onVerDetalles, 
  onMarcarFavorito, 
  onGenerarAlerta,
  onEliminar,
  permisos = {}
}) => {
  
  const [showMenu, setShowMenu] = useState(false);
  const [procesando, setProcesando] = useState(false);

  // ✅ OBTENER CONFIGURACIÓN DE SEVERIDAD
  const getSeveridadConfig = (accion) => {
    const criticas = ['eliminar_usuario', 'eliminar_reporte', 'cambiar_permisos'];
    const importantes = ['crear_usuario', 'actualizar_usuario', 'actualizar_reporte'];
    
    if (criticas.includes(accion)) {
      return { nivel: 'critica', color: '#dc3545', icon: '🔴' };
    }
    if (importantes.includes(accion)) {
      return { nivel: 'importante', color: '#fd7e14', icon: '🟡' };
    }
    return { nivel: 'normal', color: '#28a745', icon: '🟢' };
  };

  // ✅ VERIFICAR SI ES ACCIÓN RECIENTE
  const esAccionReciente = () => {
    const hace = Date.now() - new Date(accion.fecha).getTime();
    return hace < 24 * 60 * 60 * 1000; // Menos de 24 horas
  };

  // ✅ VERIFICAR SI ES ACCIÓN SOSPECHOSA
  const esAccionSospechosa = () => {
    const horaAccion = new Date(accion.fecha).getHours();
    const esHorarioInusual = horaAccion < 6 || horaAccion > 22;
    const ipSospechosa = accion.ip && !['127.0.0.1', '::1', 'localhost'].includes(accion.ip);
    
    return esHorarioInusual || ipSospechosa;
  };

  // ✅ MANEJAR ACCIONES
  const handleAction = async (actionType) => {
    setProcesando(true);
    setShowMenu(false);
    
    try {
      switch (actionType) {
        case 'detalles':
          onVerDetalles && onVerDetalles(accion);
          break;
          
        case 'favorito':
          onMarcarFavorito && await onMarcarFavorito(accion.id);
          break;
          
        case 'alerta':
          onGenerarAlerta && await onGenerarAlerta(accion);
          break;
          
        case 'eliminar':
          if (window.confirm('¿Estás seguro de que quieres eliminar este registro?')) {
            onEliminar && await onEliminar(accion.id);
          }
          break;
          
        case 'exportar':
          exportarRegistroIndividual();
          break;
          
        case 'compartir':
          await compartirRegistro();
          break;
          
        default:
          console.warn('Acción no reconocida:', actionType);
      }
    } catch (error) {
      console.error('Error al ejecutar acción:', error);
      alert('Error al ejecutar la acción');
    } finally {
      setProcesando(false);
    }
  };

  // ✅ EXPORTAR REGISTRO INDIVIDUAL
  const exportarRegistroIndividual = () => {
    const dataToExport = {
      id: accion.id,
      fecha: accion.fecha,
      usuario: accion.usuario?.nombre || 'Sistema',
      accion: accion.accion,
      entidad: accion.entidad,
      descripcion: accion.descripcion,
      ip: accion.ip,
      exportado_en: new Date().toISOString(),
      exportado_por: 'Administrador'
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], 
      { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bitacora_registro_${accion.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ✅ COMPARTIR REGISTRO
  const compartirRegistro = async () => {
    const textoCompartir = `
📋 Registro de Bitácora #${accion.id}
📅 Fecha: ${new Date(accion.fecha).toLocaleString('es-ES')}
👤 Usuario: ${accion.usuario?.nombre || 'Sistema'}
⚡ Acción: ${accion.accion}
🎯 Entidad: ${accion.entidad}
📝 Descripción: ${accion.descripcion}
🌐 IP: ${accion.ip}
    `.trim();

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Registro de Bitácora #${accion.id}`,
          text: textoCompartir
        });
      } catch {
        console.log('Compartir cancelado');
      }
    } else {
      // Fallback: copiar al portapapeles
      try {
        await navigator.clipboard.writeText(textoCompartir);
        alert('Registro copiado al portapapeles');
      } catch (error) {
        console.error('Error al copiar:', error);
        alert('Error al copiar el registro');
      }
    }
  };

  const severidadConfig = getSeveridadConfig(accion.accion);
  const esReciente = esAccionReciente();
  const esSospechosa = esAccionSospechosa();

  return (
    <div className="bitacora-actions-container">
      
      {/* ✅ INDICADORES VISUALES */}
      <div className="action-indicators">
        {esReciente && (
          <span className="indicator indicator-reciente" title="Acción reciente (últimas 24h)">
            🆕
          </span>
        )}
        {esSospechosa && (
          <span className="indicator indicator-sospechosa" title="Acción en horario inusual o IP externa">
            ⚠️
          </span>
        )}
        <span 
          className="indicator indicator-severidad"
          style={{ color: severidadConfig.color }}
          title={`Severidad: ${severidadConfig.nivel}`}
        >
          {severidadConfig.icon}
        </span>
      </div>

      {/* ✅ BOTÓN PRINCIPAL (VER DETALLES) */}
      <button
        onClick={() => handleAction('detalles')}
        className="btn-action btn-primary"
        title="Ver detalles completos"
        disabled={procesando}
      >
        👁️
      </button>

      {/* ✅ MENÚ DESPLEGABLE */}
      <div className="actions-dropdown">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="btn-action btn-menu"
          title="Más acciones"
          disabled={procesando}
        >
          ⋮
        </button>

        {showMenu && (
          <div className="dropdown-menu">
            
            {/* Acción: Marcar como favorito */}
            {permisos.marcarFavorito && (
              <button
                onClick={() => handleAction('favorito')}
                className="dropdown-item"
                disabled={procesando}
              >
                <span className="item-icon">⭐</span>
                <span className="item-text">Marcar favorito</span>
              </button>
            )}

            {/* Acción: Generar alerta */}
            {permisos.generarAlerta && severidadConfig.nivel !== 'normal' && (
              <button
                onClick={() => handleAction('alerta')}
                className="dropdown-item"
                disabled={procesando}
              >
                <span className="item-icon">🚨</span>
                <span className="item-text">Generar alerta</span>
              </button>
            )}

            {/* Acción: Exportar registro */}
            <button
              onClick={() => handleAction('exportar')}
              className="dropdown-item"
              disabled={procesando}
            >
              <span className="item-icon">📥</span>
              <span className="item-text">Exportar registro</span>
            </button>

            {/* Acción: Compartir */}
            <button
              onClick={() => handleAction('compartir')}
              className="dropdown-item"
              disabled={procesando}
            >
              <span className="item-icon">📤</span>
              <span className="item-text">Compartir</span>
            </button>

            {/* Separador */}
            <div className="dropdown-separator"></div>

            {/* Acción: Eliminar (solo si tiene permisos) */}
            {permisos.eliminar && (
              <button
                onClick={() => handleAction('eliminar')}
                className="dropdown-item dropdown-item-danger"
                disabled={procesando}
              >
                <span className="item-icon">🗑️</span>
                <span className="item-text">Eliminar registro</span>
              </button>
            )}

          </div>
        )}
      </div>

      {/* ✅ OVERLAY PARA CERRAR MENÚ */}
      {showMenu && (
        <div 
          className="dropdown-overlay"
          onClick={() => setShowMenu(false)}
        />
      )}

      {/* ✅ INDICADOR DE PROCESANDO */}
      {procesando && (
        <div className="processing-indicator">
          <span className="processing-spinner">🔄</span>
        </div>
      )}

    </div>
  );
};

export default BitacoraActions;
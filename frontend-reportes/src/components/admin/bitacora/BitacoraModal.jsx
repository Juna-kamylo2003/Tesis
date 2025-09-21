import React, { useEffect } from 'react';
import '../../styles/bitacora/bitacoraModal.css';

const BitacoraModal = ({ 
  accion, 
  visible, 
  onClose 
}) => {
  
  // ✅ MANEJAR ESC PARA CERRAR
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) {
        onClose();
      }
    };
    
    if (visible) {
      // ✅ BLOQUEAR SCROLL DEL BODY
      const originalOverflow = document.body.style.overflow;
      const originalPosition = document.body.style.position;
      const scrollY = window.scrollY;
      
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      
      document.addEventListener('keydown', handleEsc);
      
      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.position = originalPosition;
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, scrollY);
        
        document.removeEventListener('keydown', handleEsc);
      };
    }
  }, [visible, onClose]);

  if (!visible || !accion) return null;

  // ✅ FORMATEAR FECHA COMPLETA
  const formatearFechaCompleta = (fecha) => {
    try {
      const date = new Date(fecha);
      return {
        fechaCompleta: date.toLocaleDateString('es-ES', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        horaCompleta: date.toLocaleTimeString('es-ES'),
        timestamp: date.getTime(),
        relativa: obtenerTiempoRelativo(date)
      };
    } catch {
      return {
        fechaCompleta: 'Fecha inválida',
        horaCompleta: 'Hora inválida',
        timestamp: 0,
        relativa: 'Tiempo desconocido'
      };
    }
  };

  // ✅ TIEMPO RELATIVO
  const obtenerTiempoRelativo = (fecha) => {
    const ahora = new Date();
    const diferencia = ahora - fecha;
    const minutos = Math.floor(diferencia / (1000 * 60));
    const horas = Math.floor(diferencia / (1000 * 60 * 60));
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    if (dias > 0) return `Hace ${dias} día${dias > 1 ? 's' : ''}`;
    if (horas > 0) return `Hace ${horas} hora${horas > 1 ? 's' : ''}`;
    if (minutos > 0) return `Hace ${minutos} minuto${minutos > 1 ? 's' : ''}`;
    return 'Hace un momento';
  };

  // ✅ OBTENER SEVERIDAD DE LA ACCIÓN
  const getSeveridad = (accion) => {
    const criticas = ['eliminar_usuario', 'eliminar_reporte', 'cambiar_permisos'];
    const importantes = ['crear_usuario', 'actualizar_usuario', 'actualizar_reporte'];
    const accesos = ['acceso', 'logout'];
    const lecturas = ['listar_usuarios', 'listar_reportes', 'ver_detalles'];

    if (criticas.includes(accion)) return 'critica';
    if (importantes.includes(accion)) return 'importante';
    if (accesos.includes(accion)) return 'acceso';
    if (lecturas.includes(accion)) return 'lectura';
    return 'normal';
  };

  // ✅ OBTENER CONFIGURACIÓN DE SEVERIDAD
  const getSeveridadConfig = (severidad) => {
    const configs = {
      'critica': {
        color: '#dc3545',
        bg: '#f8d7da',
        icon: '🔴',
        texto: 'Acción Crítica',
        descripcion: 'Esta acción puede tener impacto significativo en el sistema'
      },
      'importante': {
        color: '#fd7e14',
        bg: '#fff3cd',
        icon: '🟡',
        texto: 'Acción Importante',
        descripcion: 'Esta acción modifica datos importantes del sistema'
      },
      'acceso': {
        color: '#007bff',
        bg: '#d1ecf1',
        icon: '🔐',
        texto: 'Acción de Acceso',
        descripcion: 'Relacionado con autenticación y acceso al sistema'
      },
      'lectura': {
        color: '#28a745',
        bg: '#d4edda',
        icon: '📖',
        texto: 'Acción de Lectura',
        descripcion: 'Consulta de información sin modificaciones'
      },
      'normal': {
        color: '#6c757d',
        bg: '#f8f9fa',
        icon: '⚪',
        texto: 'Acción Normal',
        descripcion: 'Acción estándar del sistema'
      }
    };
    return configs[severidad] || configs['normal'];
  };

  // ✅ OBTENER ICONO DE ACCIÓN
  const getActionIcon = (accion) => {
    const iconos = {
      'acceso': '🔐',
      'logout': '🔓',
      'listar_usuarios': '👥',
      'actualizar_usuario': '✏️',
      'crear_usuario': '➕',
      'eliminar_usuario': '🗑️',
      'listar_reportes': '📋',
      'actualizar_reporte': '📝',
      'eliminar_reporte': '❌',
      'exportar': '📤',
      'importar': '📥',
      'ver_detalles': '👁️',
      'cambiar_permisos': '🛡️'
    };
    return iconos[accion] || '⚡';
  };

  // ✅ FORMATEAR NOMBRE DE ACCIÓN
  const formatActionName = (accion) => {
    return accion
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  };

  // ✅ OBTENER INFORMACIÓN ADICIONAL
  const getInfoAdicional = (accion) => {
    try {
      return JSON.parse(accion.info_adicional || '{}');
    } catch {
      return {};
    }
  };

  const fechaInfo = formatearFechaCompleta(accion.fecha);
  const severidad = getSeveridad(accion.accion);
  const severidadConfig = getSeveridadConfig(severidad);
  const infoAdicional = getInfoAdicional(accion);

  return (
    <div 
      className="bitacora-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className="bitacora-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* ✅ HEADER DEL MODAL */}
        <div className="modal-header">
          <h5 className="modal-title">
            📋 Detalle de Registro #{accion.id}
          </h5>
          <button 
            onClick={onClose} 
            className="modal-close"
            type="button"
            title="Cerrar (Esc)"
          >
            ×
          </button>
        </div>

        {/* ✅ CUERPO DEL MODAL */}
        <div className="modal-body">
          <div className="detalle-grid">
            
            {/* Información temporal */}
            <div className="detalle-section temporal-section">
              <h6>🕐 Información Temporal</h6>
              <div className="detalle-items">
                <div className="detalle-item">
                  <span className="detalle-label">Fecha:</span>
                  <span className="detalle-value">{fechaInfo.fechaCompleta}</span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">Hora:</span>
                  <span className="detalle-value">{fechaInfo.horaCompleta}</span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">Hace:</span>
                  <span className="detalle-value">{fechaInfo.relativa}</span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">Timestamp:</span>
                  <span className="detalle-value timestamp">{fechaInfo.timestamp}</span>
                </div>
              </div>
            </div>

            {/* Información del usuario */}
            <div className="detalle-section usuario-section">
              <h6>👤 Información del Usuario</h6>
              <div className="detalle-items">
                <div className="detalle-item">
                  <span className="detalle-label">Nombre:</span>
                  <span className="detalle-value">{accion.usuario?.nombre || 'Sistema'}</span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">ID Usuario:</span>
                  <span className="detalle-value">#{accion.usuario?.id || 'N/A'}</span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">Email:</span>
                  <span className="detalle-value">{accion.usuario?.email || 'No disponible'}</span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">Rol:</span>
                  <span className="detalle-value">
                    <span className="rol-badge">{accion.rol?.nombre || 'N/A'}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Información de la acción */}
            <div className="detalle-section accion-section">
              <h6>⚡ Información de la Acción</h6>
              <div className="detalle-items">
                <div className="detalle-item">
                  <span className="detalle-label">Acción:</span>
                  <span className="detalle-value">
                    <span className="accion-badge">
                      {getActionIcon(accion.accion)} {formatActionName(accion.accion)}
                    </span>
                  </span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">Entidad:</span>
                  <span className="detalle-value">
                    <span className="entidad-badge">
                      {getEntityIcon(accion.entidad)} {accion.entidad}
                    </span>
                  </span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">Severidad:</span>
                  <span className="detalle-value">
                    <div 
                      className="severidad-badge"
                      style={{
                        background: severidadConfig.bg,
                        color: severidadConfig.color,
                        border: `1px solid ${severidadConfig.color}40`
                      }}
                    >
                      {severidadConfig.icon} {severidadConfig.texto}
                    </div>
                  </span>
                </div>
                <div className="detalle-item full-width">
                  <span className="detalle-label">Descripción:</span>
                  <div className="descripcion-completa">
                    {accion.descripcion || 'Sin descripción disponible'}
                  </div>
                </div>
              </div>
            </div>

            {/* Información técnica */}
            <div className="detalle-section tecnica-section">
              <h6>🔧 Información Técnica</h6>
              <div className="detalle-items">
                <div className="detalle-item">
                  <span className="detalle-label">Dirección IP:</span>
                  <span className="detalle-value">
                    <span className="ip-badge">
                      {accion.ip === '::1' ? '🏠 localhost (::1)' : `🌐 ${accion.ip}`}
                    </span>
                  </span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">User Agent:</span>
                  <span className="detalle-value user-agent">
                    {accion.user_agent || 'No disponible'}
                  </span>
                </div>
                <div className="detalle-item">
                  <span className="detalle-label">ID Sesión:</span>
                  <span className="detalle-value session-id">
                    {accion.session_id || 'No disponible'}
                  </span>
                </div>
              </div>
            </div>

            {/* Información adicional */}
            {Object.keys(infoAdicional).length > 0 && (
              <div className="detalle-section adicional-section">
                <h6>📋 Información Adicional</h6>
                <div className="info-adicional">
                  <pre className="json-viewer">
                    {JSON.stringify(infoAdicional, null, 2)}
                  </pre>
                </div>
              </div>
            )}

            {/* Contexto y riesgo */}
            <div className="detalle-section contexto-section">
              <h6>🛡️ Contexto y Evaluación</h6>
              <div className="contexto-info">
                <div className="contexto-item">
                  <span className="contexto-label">Evaluación de Riesgo:</span>
                  <div className="riesgo-evaluation">
                    <div 
                      className="riesgo-level"
                      style={{
                        background: severidadConfig.bg,
                        color: severidadConfig.color,
                        border: `2px solid ${severidadConfig.color}`
                      }}
                    >
                      {severidadConfig.icon} {severidadConfig.descripcion}
                    </div>
                  </div>
                </div>
                
                <div className="contexto-item">
                  <span className="contexto-label">Recomendaciones:</span>
                  <div className="recomendaciones">
                    {getRecomendaciones(severidad).map((rec, index) => (
                      <div key={index} className="recomendacion-item">
                        💡 {rec}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ✅ FOOTER DEL MODAL */}
        <div className="modal-footer">
          <button 
            onClick={onClose} 
            className="btn-modal-close"
            type="button"
          >
            Cerrar
          </button>
          <button 
            onClick={() => {
              const dataToExport = {
                registro: accion,
                timestamp_exportacion: new Date().toISOString(),
                exportado_por: 'Admin'
              };
              
              const blob = new Blob([JSON.stringify(dataToExport, null, 2)], 
                { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `bitacora_registro_${accion.id}_${Date.now()}.json`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="btn-modal-action"
            type="button"
          >
            📥 Exportar Registro
          </button>
        </div>
      </div>
    </div>
  );
};

// ✅ FUNCIONES AUXILIARES

const getEntityIcon = (entidad) => {
  const iconos = {
    'usuario': '👤',
    'reporte': '📋',
    'sistema': '⚙️',
    'configuracion': '🔧',
    'backup': '💾',
    'sesion': '🔐'
  };
  return iconos[entidad] || '📄';
};

const getRecomendaciones = (severidad) => {
  const recomendaciones = {
    'critica': [
      'Revisar si esta acción fue autorizada',
      'Verificar la identidad del usuario que realizó la acción',
      'Considerar implementar aprobaciones adicionales para estas acciones',
      'Monitorear patrones inusuales en acciones críticas'
    ],
    'importante': [
      'Verificar que los cambios sean correctos',
      'Documentar las razones del cambio',
      'Notificar a los supervisores si es necesario'
    ],
    'acceso': [
      'Verificar la ubicación del acceso',
      'Confirmar que es el usuario legítimo',
      'Revisar patrones de acceso inusuales'
    ],
    'lectura': [
      'Monitorear accesos frecuentes a información sensible',
      'Verificar permisos de acceso'
    ],
    'normal': [
      'Acción estándar, no requiere acciones especiales'
    ]
  };

  return recomendaciones[severidad] || recomendaciones['normal'];
};

export default BitacoraModal;
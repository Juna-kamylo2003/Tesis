import React, { useState } from 'react';
import AdminUsuarios from './AdminUsuarios';
import AdminReportes from './AdminReportes';
import AdminBitacora from './AdminBitacora';
import AdminEstadisticas from './AdminEstadisticas';
import '../styles/panelAdmin.css';

const PanelAdmin = () => {
  const [tab, setTab] = useState('reportes');
  const [loading, setLoading] = useState(false);

  const tabs = [
    {
      id: 'reportes',
      label: 'Reportes',
      icon: '📋',
      component: AdminReportes,
      description: 'Gestión de reportes ciudadanos'
    },
    {
      id: 'usuarios',
      label: 'Usuarios',
      icon: '👥',
      component: AdminUsuarios,
      description: 'Administración de usuarios'
    },
    {
      id: 'estadisticas',
      label: 'Estadísticas',
      icon: '📊',
      component: AdminEstadisticas,
      description: 'Análisis y métricas del sistema'
    },
    {
      id: 'bitacora',
      label: 'Bitácora',
      icon: '📝',
      component: AdminBitacora,
      description: 'Registro de actividades'
    }
  ];

  const handleTabChange = (newTab) => {
    if (newTab === tab) return;
    setLoading(true);
    setTimeout(() => {
      setTab(newTab);
      setLoading(false);
    }, 300);
  };

  const currentTab = tabs.find(t => t.id === tab);
  const CurrentComponent = currentTab?.component;
  const adminName = localStorage.getItem('userName') || 'Administrador';

  return (
    <div className="panel-admin-container">
      <div className="panel-admin-wrapper">
        {/* Header */}
        <div className="panel-header">
          <h1 className="panel-title">🛡️ Panel de Administración</h1>
          <p className="panel-subtitle">
            Centro de control y gestión del sistema de informes ciudadanos
          </p>
          <div className="admin-info">
            <div className="admin-welcome">
              Bienvenido, <strong>{adminName}</strong> •{' '}
              {new Date().toLocaleDateString('es-ES', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <div className="admin-status">
              <span className="status-indicator"></span>
              Sistema operativo
            </div>
          </div>
        </div>

        {/* Navegación de tabs */}
        <div className="panel-navigation">
          <div className="nav-tabs-custom">
            {tabs.map((tabItem) => (
              <button
                key={tabItem.id}
                className={`nav-tab ${tab === tabItem.id ? 'active' : ''}`}
                onClick={() => handleTabChange(tabItem.id)}
                disabled={loading}
              >
                <span className="tab-icon">{tabItem.icon}</span>
                <span>{tabItem.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="admin-breadcrumb">
          🏠 Panel Admin
          <span>▶</span>
          <span className="breadcrumb-current">
            {currentTab?.icon} {currentTab?.label}
          </span>
        </div>

        {/* Contenido del panel */}
        <div className="panel-content">
          <div className="content-header">
            <h2 className="content-title">
              {currentTab?.icon} {currentTab?.label}
            </h2>
            <p style={{ margin: '0.5rem 0 0 0', color: '#6c757d', fontSize: '0.9rem' }}>
              {currentTab?.description}
            </p>
          </div>
          <div className="content-body">
            {loading ? (
              <div className="tab-loading">
                <div className="loading-spinner">🔄</div>
                <p className="loading-text">
                  Cargando {currentTab?.label.toLowerCase()}...
                </p>
              </div>
            ) : (
              CurrentComponent && <CurrentComponent />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanelAdmin;
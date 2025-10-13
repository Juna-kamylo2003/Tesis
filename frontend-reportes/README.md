# 🌐 Frontend - Aplicación Web Monitoreo de Fuentes de Agua

## 📖 Descripción

Frontend desarrollado en **React 19** con **Vite** que proporciona la interfaz de usuario para la aplicación de monitoreo comunitario de fuentes de agua. Incluye un sistema completo de reportes, mapas interactivos, dashboards administrativos y visualización de estadísticas.

## 🚀 Stack Tecnológico

| Tecnología | Versión | Propósito |
|-----------|---------|-----------|
| **React** | 19.1.0 | Framework de interfaz de usuario |
| **Vite** | Latest | Herramienta de construcción y desarrollo |
| **Bootstrap** | 5.3.6 | Framework CSS y componentes |
| **Leaflet** | 1.9.4 | Mapas interactivos |
| **Chart.js** | 4.5.0 | Gráficos y visualizaciones |
| **Axios** | 1.9.0 | Cliente HTTP para API |
| **React Leaflet** | 5.0.0 | Integración React + Leaflet |
| **React ChartJS** | 5.3.0 | Integración React + Chart.js |
| **XLSX** | 0.18.5 | Exportación de datos Excel |

## 🏗️ Arquitectura de Componentes

### Estructura Principal
```
src/
├── components/
│   ├── admin/              # Panel administrativo completo
│   ├── auth/               # Autenticación y registro
│   ├── common/             # Componentes reutilizables
│   └── styles/             # Estilos CSS modulares
├── services/               # Servicios API
├── context/                # Context API React
├── utils/                  # Funciones utilitarias
└── assets/                 # Recursos estáticos
```

## 🧩 Componentes Principales

### 🔐 Autenticación (`/auth`)
- **Login.jsx** - Formulario de inicio de sesión
- **Register.jsx** - Registro de nuevos usuarios
- **ModalAuth.jsx** - Modal para auth rápida

### 👤 Usuario
- **PerfilUsuario.jsx** - Gestión de perfil personal
- **CrearReporte.jsx** - Formulario de creación de reportes
- **ReporteList.jsx** - Lista y filtros de reportes
- **ReporteCard.jsx** - Tarjeta individual de reporte
- **ComentarioSection.jsx** - Sistema de comentarios

### 🛠️ Panel Administrativo (`/admin`)
- **PanelAdmin.jsx** - Dashboard principal de administración
- **AdminUsuarios.jsx** - Gestión completa de usuarios
- **AdminReportes.jsx** - Administración de reportes
- **AdminEstadisticas.jsx** - Visualización de estadísticas
- **AdminBitacora.jsx** - Logs de auditoría del sistema

### 📊 Estadísticas (`/admin/estadisticas`)
- **EstadisticaGeneral.jsx** - Métricas generales del sistema
- **EstadisticaPorTipo.jsx** - Análisis por tipos de problema
- **EstadisticaPorUsuario.jsx** - Actividad por usuarios
- **EstadisticaPorUbicacion.jsx** - Análisis geográfico
- **EstadisticaTopUsuarios.jsx** - Rankings de usuarios activos
- **EstadisticaPromedios.jsx** - Promedios y tendencias

### 🗺️ Mapas y Visualización (`/admin/dashboard`)
- **DashboardMapa.jsx** - Mapa principal con reportes
- **MapaCalor.jsx** - Mapa de calor por densidad
- **DashboardGraficos.jsx** - Gráficos interactivos

## 🔌 Servicios API

### 📡 Servicios Implementados (`/services`)

#### usuarioService.js
```javascript
- registrarUsuario()
- loginUsuario()
- obtenerPerfil()
- actualizarPerfil()
- obtenerUsuarios()
- eliminarUsuario()
```

#### reporteService.js
```javascript
- crearReporte()
- obtenerReportes()
- obtenerReportePorId()
- actualizarReporte()
- eliminarReporte()
- obtenerReportesPorUsuario()
- obtenerEstadisticasReportes()
```

#### estadisticaEnVivoService.js
```javascript
- getEstadisticasGenerales()
- getEstadisticasPorTipo()
- getEstadisticasPorUsuario()
- getEstadisticasPorUbicacion()
- getTopUsuarios()
- getMapaCalor()
// ... 14 servicios de estadísticas diferentes
```

#### comentarioService.js
```javascript
- crearComentario()
- obtenerComentariosPorReporte()
- eliminarComentario()
```

#### reaccionService.js
```javascript
- crearReaccion()
- obtenerReaccionesPorReporte()
- eliminarReaccion()
```

## 🎨 Sistema de Estilos

### CSS Modular (`/styles`)
```
styles/
├── AdminEstadisticas.css
├── estadisticas/
│   ├── estadisticaGeneral.css
│   ├── estadisticaPorUsuario.css
│   └── estadisticaPorTipo.css
├── usuarios/
│   └── usuariosStats.css
└── reportes/
    └── reporteCard.css
```

### Características del Diseño
- ✅ **Responsive Design** - Adaptable a móviles y desktop
- ✅ **Bootstrap 5** - Framework CSS profesional
- ✅ **Iconografía** - Emojis y iconos descriptivos
- ✅ **Paleta de colores** - Esquema cohesivo azul/verde
- ✅ **Animaciones** - Transiciones suaves
- ✅ **Accesibilidad** - Contraste y navegación por teclado

## 🗺️ Funcionalidades de Mapas

### Integración con Leaflet
- **Mapas base** de OpenStreetMap
- **Marcadores personalizados** para reportes
- **Popup informativos** con detalles del reporte
- **Filtros geográficos** por ubicación
- **Mapas de calor** por densidad de reportes
- **Geolocalización** del usuario
- **Controles de zoom** y navegación

## 📈 Visualización de Datos

### Gráficos con Chart.js
- **Gráficos de barras** - Reportes por tipo
- **Gráficos de línea** - Tendencias temporales
- **Gráficos circulares** - Distribución por estados
- **Gráficos de área** - Evolución en el tiempo
- **Métricas de KPI** - Indicadores clave

## 🔄 Gestión de Estado

### Context API
```javascript
// UserContext.jsx
const UserContext = createContext();
- Manejo de estado de usuario autenticado
- Información de perfil global
- Estado de autenticación
```

### Estado Local
- **useState** para estados de componente
- **useEffect** para ciclo de vida
- **Custom hooks** para lógica reutilizable

## 🚀 Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo local
npm run dev
# Servidor disponible en http://localhost:5173

# Construcción para producción
npm run build

# Previsualización de build
npm run preview

# Linting
npm run lint
```

## ⚙️ Configuración

### Variables de Entorno
```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Monitoreo Fuentes de Agua
VITE_MAP_CENTER_LAT=4.6097
VITE_MAP_CENTER_LNG=-74.0817
```

### vite.config.js
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
```

## 📱 Funcionalidades por Rol

### 👤 Usuario Regular
- ✅ Crear reportes con foto y geolocalización
- ✅ Ver todos los reportes públicos
- ✅ Comentar en reportes
- ✅ Reaccionar (like) a reportes
- ✅ Gestionar perfil personal
- ✅ Ver sus propios reportes

### 🛠️ Administrador
- ✅ Todo lo del usuario regular +
- ✅ Dashboard completo de administración
- ✅ Gestión de usuarios (CRUD)
- ✅ Moderación de reportes
- ✅ Estadísticas avanzadas (14 tipos)
- ✅ Visualización de bitácora/logs
- ✅ Exportación de datos

## 🎯 Páginas y Rutas

### Estructura de Navegación
```
/ (Página principal)
├── Lista de reportes
├── Mapa de reportes
├── Modal de autenticación
└── Crear reporte

/perfil
├── Información personal
├── Mis reportes
└── Configuración

/admin (Solo administradores)
├── Dashboard principal
├── /usuarios - Gestión de usuarios
├── /reportes - Administración de reportes
├── /estadisticas - Analytics completo
└── /bitacora - Logs del sistema
```

## 📊 Métricas y Análisis

### Dashboard Administrativo
1. **Estadísticas Generales** - Totales y resúmenes
2. **Por Tipo de Problema** - Categorización de reportes
3. **Por Usuario** - Actividad individual
4. **Por Ubicación** - Análisis geográfico
5. **Por Fecha** - Tendencias temporales
6. **Top Usuarios** - Rankings de actividad
7. **Por Hora** - Patrones de uso diario
8. **Tipo + Fecha** - Análisis cruzado
9. **Usuario + Tipo** - Preferencias por usuario
10. **Promedios** - Métricas estadísticas
11. **Más Comentados** - Engagement alto
12. **Más Reacciones** - Popularidad
13. **Usuarios Activos** - Participación
14. **Mapa de Calor** - Densidad geográfica

## 🔧 Integración Backend

### Configuración Axios
```javascript
const API_BASE_URL = 'http://localhost:3000/api';

// Interceptores para autenticación
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## 🛡️ Seguridad Frontend

- ✅ **Validación de formularios** en cliente
- ✅ **Sanitización de inputs** antes de envío
- ✅ **Gestión segura de tokens** JWT
- ✅ **Protección de rutas** por roles
- ✅ **Validación de archivos** antes de subida

## 📱 Responsive Design

### Breakpoints Bootstrap
- **xs**: < 576px (móviles pequeños)
- **sm**: ≥ 576px (móviles)
- **md**: ≥ 768px (tablets)
- **lg**: ≥ 992px (desktop pequeño)
- **xl**: ≥ 1200px (desktop grande)

## 🚧 Pendientes para Producción

| Funcionalidad | Estado | Prioridad |
|---------------|--------|-----------|
| **Editor de imágenes** | 🔧 Pendiente | Alta |
| **Optimización de imágenes** | 🔧 Pendiente | Alta |
| **PWA (Progressive Web App)** | 🔧 Pendiente | Media |
| **Notificaciones push** | 🔧 Pendiente | Media |
| **Modo offline** | 🔧 Pendiente | Baja |

---

*Frontend desarrollado con React moderno y mejores prácticas de UX/UI para una experiencia de usuario óptima.*

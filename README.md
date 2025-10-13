# 💧 Aplicación Web Para el Monitoreo Comunitario de Fuentes de Agua

## 📖 Descripción del Proyecto

Esta aplicación web permite el **monitoreo comunitario colaborativo de fuentes de agua**, facilitando que los ciudadanos reporten problemas relacionados con el suministro de agua, documenten el estado de las fuentes hídricas y participen activamente en la gestión del recurso hídrico de su comunidad.

La plataforma integra funcionalidades de **geolocalización**, **documentación fotográfica**, **análisis estadístico** y **gestión administrativa** para crear un sistema completo de monitoreo participativo que beneficia tanto a la comunidad como a las autoridades responsables de la gestión del agua.

## 🎯 Objetivos

### Objetivo General
Desarrollar una plataforma web que facilite el monitoreo comunitario de fuentes de agua mediante reportes georeferenciados, permitiendo la participación ciudadana en la gestión y conservación del recurso hídrico.

### Objetivos Específicos
- ✅ Implementar un sistema de reportes georeferenciados con documentación fotográfica
- ✅ Desarrollar un panel administrativo para gestión y análisis de reportes
- ✅ Crear un sistema de estadísticas y análisis en tiempo real
- ✅ Facilitar la interacción comunitaria mediante comentarios y reacciones
- ✅ Proporcionar herramientas de visualización geográfica y temporal de los datos

## 🏗️ Arquitectura del Sistema

### Stack Tecnológico

**Backend:**
- **Node.js** con **TypeScript** - Servidor y lógica de negocio
- **Express.js** - Framework web RESTful
- **Sequelize** - ORM para base de datos
- **MySQL** - Base de datos relacional
- **JWT** - Autenticación y autorización
- **Multer** - Manejo de archivos/imágenes
- **bcryptjs** - Encriptación de contraseñas

**Frontend:**
- **React 19** - Interfaz de usuario
- **Vite** - Herramienta de construcción
- **Bootstrap 5** - Framework CSS
- **Leaflet** - Mapas interactivos
- **Chart.js** - Gráficos y estadísticas
- **Axios** - Cliente HTTP

### Arquitectura de Capas

```
┌─────────────────────────────────────┐
│           FRONTEND (React)          │
│  - Interfaz Usuario                 │
│  - Dashboard Admin                  │
│  - Mapas y Visualizaciones         │
└─────────────────────────────────────┘
              │ HTTP/REST
┌─────────────────────────────────────┐
│        BACKEND (Node.js/TS)        │
│  - Controladores                    │
│  - Middlewares                      │
│  - Autenticación JWT               │
└─────────────────────────────────────┘
              │ Sequelize ORM
┌─────────────────────────────────────┐
│       BASE DE DATOS (MySQL)        │
│  - Usuarios y Roles                 │
│  - Reportes Georeferenciados       │
│  - Estadísticas y Bitácora         │
└─────────────────────────────────────┘
```

## 🗄️ Estructura de la Base de Datos

La base de datos está **completamente estructurada** y contiene las siguientes entidades principales:

### Entidades Principales

| Entidad | Descripción | Estado |
|---------|-------------|---------|
| **usuarios** | Gestión de usuarios del sistema | ✅ Completa |
| **roles** | Definición de permisos (admin/usuario) | ✅ Completa |
| **reportes** | Reportes de problemas en fuentes de agua | ✅ Completa |
| **tipos_problema** | Categorización de tipos de problemas | ✅ Completa |
| **comentarios** | Sistema de comentarios en reportes | ✅ Completa |
| **reacciones** | Sistema de likes/reacciones | ✅ Completa |
| **bitacora** | Auditoría de acciones del sistema | ✅ Completa |
| **estadisticas** | Métricas y análisis del sistema | ✅ Completa |

### Relaciones Implementadas
- Usuario → Rol (belongsTo)
- Reporte → Usuario (belongsTo)
- Reporte → TipoProblema (belongsTo)
- Comentario → Usuario y Reporte (belongsTo)
- Reacción → Usuario y Reporte (belongsTo)
- Bitácora → Usuario y Rol (belongsTo)

## ⚡ Funcionalidades Implementadas

### 👤 Gestión de Usuarios
- ✅ Registro y autenticación con JWT
- ✅ Perfiles de usuario personalizables
- ✅ Sistema de roles (Administrador/Usuario)
- ✅ Gestión de usuarios desde panel admin

### 📋 Sistema de Reportes
- ✅ Creación de reportes con geolocalización
- ✅ Subida y visualización de fotografías
- ✅ Categorización por tipos de problema
- ✅ Estados de seguimiento (pendiente/en proceso/resuelto)
- ✅ Filtros avanzados (fecha, ubicación, tipo, estado)

### 💬 Interacción Comunitaria
- ✅ Sistema de comentarios en reportes
- ✅ Reacciones (likes) en reportes
- ✅ Seguimiento de actividad por usuario

### 📊 Análisis y Estadísticas
- ✅ Dashboard administrativo completo
- ✅ 14 tipos diferentes de estadísticas
- ✅ Gráficos interactivos con Chart.js
- ✅ Mapas de calor geográficos
- ✅ Análisis temporal y por ubicación
- ✅ Rankings de usuarios más activos
- ✅ Métricas de engagement

### 🗺️ Visualización Geográfica
- ✅ Mapas interactivos con Leaflet
- ✅ Marcadores georeferenciados
- ✅ Mapas de calor por densidad de reportes
- ✅ Filtros geográficos por ubicación

### 🔐 Panel Administrativo
- ✅ Gestión completa de usuarios
- ✅ Administración de reportes
- ✅ Sistema de bitácora/auditoría
- ✅ Estadísticas avanzadas
- ✅ Exportación de datos

## 📁 Estructura del Proyecto

```
PROFI/
├── backend-project/                 # API Backend (Node.js + TypeScript)
│   ├── src/
│   │   ├── controller/             # 8 Controladores implementados
│   │   │   ├── UsuarioController.ts
│   │   │   ├── ReporteController.ts
│   │   │   ├── EstadisticaController.ts
│   │   │   ├── EstadisticaEnVivoController.ts
│   │   │   ├── ComentarioController.ts
│   │   │   ├── ReaccionController.ts
│   │   │   ├── BitacoraController.ts
│   │   │   ├── RolController.ts
│   │   │   └── TipoProblemaController.ts
│   │   ├── model/                  # Modelos Sequelize
│   │   ├── routes/                 # Rutas API RESTful
│   │   ├── middlewares/            # Auth, Upload, ErrorHandler
│   │   ├── db/                     # Configuración BD
│   │   └── types/                  # Tipos TypeScript
│   ├── public/img/                 # Almacenamiento imágenes
│   └── package.json
├── frontend-reportes/              # Frontend React
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/              # Panel administrativo
│   │   │   ├── auth/               # Autenticación
│   │   │   ├── common/             # Componentes comunes
│   │   │   └── styles/             # Estilos CSS
│   │   ├── services/               # Servicios API
│   │   ├── context/                # Context API
│   │   └── utils/                  # Utilidades
│   └── package.json
└── README.md                       # Este archivo
```

## 🚀 Estado Actual del Desarrollo

### ✅ Completado (85% del proyecto)

**Backend (100% funcional):**
- ✅ API RESTful completa con 8 controladores
- ✅ Autenticación y autorización JWT
- ✅ Base de datos estructurada y poblada
- ✅ Sistema de archivos/imágenes básico
- ✅ Middlewares de seguridad
- ✅ Estadísticas avanzadas (14 tipos)

**Frontend (100% funcional):**
- ✅ Interfaz de usuario completa
- ✅ Dashboard administrativo
- ✅ Sistema de mapas interactivos
- ✅ Gráficos y visualizaciones
- ✅ Responsive design
- ✅ Integración completa con backend

### 🔧 Pendiente para Producción

| Tarea | Prioridad | Tiempo Estimado |
|-------|-----------|-----------------|
| **Despliegue en servidor** | 🔴 Alta | 1-2 semanas |
| **Optimización guardado de imágenes** | 🔴 Alta | 1 semana |
| **Editor de imágenes pre-subida** | 🟡 Media | 1-2 semanas |
| Configuración variables de entorno | 🟡 Media | 2-3 días |
| Testing automatizado | 🟢 Baja | 1 semana |
| Documentación API | 🟢 Baja | 3-4 días |

## 🛠️ Instalación y Configuración

### Requisitos Previos
- Node.js 16+ 
- MySQL 8.0+
- npm o yarn

### Backend
```bash
cd backend-project
npm install
npm run dev
```

### Frontend
```bash
cd frontend-reportes
npm install
npm run dev
```

### Variables de Entorno
```env
# Backend (.env)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=monitoreo_agua
JWT_SECRET=your_jwt_secret
PORT=3000

# Frontend
VITE_API_URL=http://localhost:3000/api
```

## 📱 Casos de Uso Principales

1. **Ciudadano reporta problema**: Usuario registra problema en fuente de agua con foto y ubicación
2. **Administrador gestiona reportes**: Admin revisa, categoriza y actualiza estado de reportes
3. **Comunidad interactúa**: Usuarios comentan y reaccionan a reportes relevantes
4. **Análisis de datos**: Admin genera estadísticas y reportes para toma de decisiones
5. **Monitoreo geográfico**: Visualización de problemáticas por zonas geográficas

## 🏆 Impacto Esperado

- **Participación Ciudadana**: Plataforma digital para involucrar a la comunidad
- **Gestión Eficiente**: Herramientas para autoridades y organizaciones
- **Datos Georeferenciados**: Información precisa para toma de decisiones
- **Transparencia**: Seguimiento público del estado de las fuentes de agua
- **Sostenibilidad**: Contribución a la conservación del recurso hídrico

## 👥 Autores

**Desarrollador:** Juan Camilo Camacho  
**Institución:** Universidad [Nombre]  
**Programa:** Ingeniería de Sistemas  
**Año:** 2024-2025

## 📄 Licencia

Este proyecto está desarrollado como trabajo de grado académico.

---

*Esta aplicación representa una solución tecnológica innovadora para el monitoreo participativo de recursos hídricos, integrando tecnologías web modernas con el compromiso ciudadano hacia la sostenibilidad ambiental.*
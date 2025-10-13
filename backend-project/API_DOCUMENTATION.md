# 📋 Documentación API - Backend

## 🏗️ Arquitectura de la API

Esta API RESTful está construida con **Node.js + TypeScript + Express** y utiliza **Sequelize** como ORM para **MySQL**. Implementa autenticación JWT y está organizada en 8 controladores principales.

## 🔐 Autenticación

### JWT (JSON Web Tokens)
- **Header:** `Authorization: Bearer <token>`
- **Expiración:** Configurable (por defecto 24h)
- **Roles:** `admin` y `usuario`

### Middlewares de Seguridad
- `requireAuth`: Valida token JWT
- `requireAdmin`: Requiere rol de administrador
- `errorHandler`: Manejo centralizado de errores

## 📊 Controladores y Endpoints

### 1. 👤 UsuarioController (`/api/usuarios`)

#### Endpoints Públicos
```http
POST /api/usuarios/registro
```
**Descripción:** Registro de nuevos usuarios
**Body:**
```json
{
  "nombre": "string",
  "correo": "string",
  "password": "string",
  "telefono": "string (opcional)"
}
```

```http
POST /api/usuarios/login
```
**Descripción:** Autenticación de usuarios
**Body:**
```json
{
  "correo": "string",
  "password": "string"
}
```
**Respuesta:**
```json
{
  "token": "jwt_token",
  "usuario": {
    "id": "number",
    "nombre": "string",
    "correo": "string",
    "rol": "object"
  }
}
```

#### Endpoints Protegidos (Requieren Auth)
```http
GET /api/usuarios/perfil
PUT /api/usuarios/perfil
GET /api/usuarios/mis-reportes
GET /api/usuarios/estadisticas
```

#### Endpoints Admin
```http
GET /api/usuarios
PUT /api/usuarios/:id
DELETE /api/usuarios/:id
GET /api/usuarios/:id/reportes
```

### 2. 📋 ReporteController (`/api/reportes`)

#### Endpoints Públicos
```http
POST /api/reportes
```
**Descripción:** Crear nuevo reporte
**Content-Type:** `multipart/form-data`
**Body:**
```json
{
  "descripcion": "string",
  "ubicacion": "string",
  "latitud": "number",
  "longitud": "number",
  "tipo_problema_id": "number",
  "usuario_id": "number",
  "foto": "file (opcional)"
}
```

```http
GET /api/reportes
GET /api/reportes/:id
```

#### Endpoints Protegidos
```http
PUT /api/reportes/:id
DELETE /api/reportes/:id
GET /api/reportes/usuario/:usuarioId
GET /api/reportes/estadisticas/generales
```

#### Endpoints Admin
```http
GET /api/reportes/estadisticas/actividad
GET /api/reportes/estadisticas/rankings
GET /api/reportes/estadisticas/geografico
GET /api/reportes/estadisticas/personalizado
```

### 3. 📊 EstadisticaEnVivoController (`/api/estadisticas-vivo`)

#### Estadísticas Disponibles
```http
GET /api/estadisticas-vivo/generales
```
**Respuesta:**
```json
{
  "totalUsuarios": "number",
  "totalReportes": "number",
  "totalComentarios": "number",
  "reportesPendientes": "number",
  "reportesHoy": "number"
}
```

```http
GET /api/estadisticas-vivo/por-tipo
GET /api/estadisticas-vivo/por-usuario
GET /api/estadisticas-vivo/por-ubicacion
GET /api/estadisticas-vivo/por-fecha
GET /api/estadisticas-vivo/top-usuarios
GET /api/estadisticas-vivo/por-hora
GET /api/estadisticas-vivo/tipo-y-fecha
GET /api/estadisticas-vivo/usuario-y-tipo
GET /api/estadisticas-vivo/promedio-reportes
GET /api/estadisticas-vivo/reportes-mas-comentarios
GET /api/estadisticas-vivo/reportes-mas-reacciones
GET /api/estadisticas-vivo/usuarios-mas-activos
GET /api/estadisticas-vivo/mapa-calor
```

### 4. 💬 ComentarioController (`/api/comentarios`)

```http
POST /api/comentarios
```
**Body:**
```json
{
  "texto": "string",
  "reporte_id": "number",
  "usuario_id": "number"
}
```

```http
GET /api/comentarios/reporte/:reporteId
PUT /api/comentarios/:id (Auth requerida)
DELETE /api/comentarios/:id (Auth requerida)
```

### 5. ❤️ ReaccionController (`/api/reacciones`)

```http
POST /api/reacciones
```
**Body:**
```json
{
  "tipo": "like",
  "reporte_id": "number",
  "usuario_id": "number"
}
```

```http
GET /api/reacciones/reporte/:reporteId
DELETE /api/reacciones/:id (Auth requerida)
```

### 6. 📝 BitacoraController (`/api/bitacora`)

#### Endpoints Admin
```http
GET /api/bitacora
POST /api/bitacora
```
**Body:**
```json
{
  "accion": "string",
  "descripcion": "string",
  "usuario_id": "number",
  "rol_id": "number"
}
```

### 7. 🏷️ TipoProblemaController (`/api/tipos_problema`)

```http
GET /api/tipos_problema
POST /api/tipos_problema (Admin)
PUT /api/tipos_problema/:id (Admin)
DELETE /api/tipos_problema/:id (Admin)
```

### 8. 👥 RolController (`/api/roles`)

```http
GET /api/roles
POST /api/roles (Admin)
PUT /api/roles/:id (Admin)
DELETE /api/roles/:id (Admin)
```

## 🗄️ Modelos de Base de Datos

### Usuario
```typescript
interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  password: string;
  telefono?: string;
  foto?: string;
  rol_id: number;
  fecha_registro: Date;
  activo: boolean;
}
```

### Reporte
```typescript
interface Reporte {
  id: number;
  descripcion: string;
  ubicacion: string;
  latitud: number;
  longitud: number;
  foto?: string;
  estado: 'pendiente' | 'en_proceso' | 'resuelto';
  fecha_reporte: Date;
  usuario_id: number;
  tipo_problema_id: number;
}
```

### TipoProblema
```typescript
interface TipoProblema {
  id: number;
  descripcion: string;
  activo: boolean;
}
```

### Comentario
```typescript
interface Comentario {
  id: number;
  texto: string;
  fecha_comentario: Date;
  usuario_id: number;
  reporte_id: number;
}
```

### Reaccion
```typescript
interface Reaccion {
  id: number;
  tipo: 'like';
  fecha_reaccion: Date;
  usuario_id: number;
  reporte_id: number;
}
```

### Rol
```typescript
interface Rol {
  id: number;
  descripcion: string;
  permisos: string;
}
```

### Bitacora
```typescript
interface Bitacora {
  id: number;
  accion: string;
  descripcion: string;
  fecha_accion: Date;
  usuario_id: number;
  rol_id: number;
}
```

## 🔧 Configuración

### Variables de Entorno
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=monitoreo_agua
JWT_SECRET=your_secret_key
PORT=3000
```

### Dependencias Principales
```json
{
  "express": "^4.21.2",
  "sequelize": "^6.37.7",
  "mysql2": "^2.3.3",
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^3.0.2",
  "multer": "^2.0.1",
  "cors": "^2.8.5",
  "typescript": "^5.8.3"
}
```

## 📤 Respuestas de la API

### Formato de Respuesta Exitosa
```json
{
  "success": true,
  "data": "object | array",
  "message": "string (opcional)"
}
```

### Formato de Respuesta de Error
```json
{
  "success": false,
  "error": "string",
  "message": "string",
  "statusCode": "number"
}
```

## 🔍 Códigos de Estado HTTP

| Código | Descripción |
|--------|-------------|
| 200 | OK - Operación exitosa |
| 201 | Created - Recurso creado |
| 400 | Bad Request - Datos inválidos |
| 401 | Unauthorized - Token inválido/faltante |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - Recurso no encontrado |
| 500 | Internal Server Error - Error del servidor |

## 📁 Estructura de Archivos

```
backend-project/src/
├── controller/          # Lógica de negocio
├── model/              # Modelos Sequelize
├── routes/             # Definición de rutas
├── middlewares/        # Middlewares personalizados
├── db/                 # Configuración base de datos
├── types/              # Tipos TypeScript
└── index.ts           # Punto de entrada
```

## 🚀 Comandos de Desarrollo

```bash
# Desarrollo
npm run dev

# Construcción
npm run build

# Producción
npm start
```

## 🔄 Relaciones de Base de Datos

```
Usuario (1) ←→ (N) Reporte
Usuario (1) ←→ (N) Comentario
Usuario (1) ←→ (N) Reaccion
Usuario (1) ←→ (N) Bitacora
Reporte (1) ←→ (N) Comentario
Reporte (1) ←→ (N) Reaccion
TipoProblema (1) ←→ (N) Reporte
Rol (1) ←→ (N) Usuario
Rol (1) ←→ (N) Bitacora
```

## 📋 Validaciones Implementadas

- **Correo único** en registro de usuarios
- **Contraseñas encriptadas** con bcrypt
- **Validación de roles** en endpoints protegidos
- **Sanitización de datos** en todos los endpoints
- **Validación de archivos** en subida de imágenes

---

*API desarrollada siguiendo principios REST y mejores prácticas de seguridad.*
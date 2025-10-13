# 🗄️ Documentación de Base de Datos - Monitoreo de Fuentes de Agua

## 📋 Información General

**Sistema de Gestión:** MySQL 8.0+  
**ORM:** Sequelize 6.37.7  
**Charset:** UTF8MB4  
**Collation:** utf8mb4_unicode_ci  
**Estado:** ✅ **Completamente Estructurada y Lista para Producción**

## 🏗️ Diagrama Entidad-Relación (ER)

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│      ROLES      │    │    USUARIOS     │    │  TIPO_PROBLEMAS │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (PK)         │◄──┐│ id (PK)         │    │ id (PK)         │
│ descripcion     │   ││ nombre          │    │ descripcion     │
│ permisos        │   ││ correo (UNIQUE) │    │ activo          │
└─────────────────┘   ││ password        │    └─────────────────┘
                      ││ telefono        │           │
┌─────────────────┐   ││ foto            │           │
│    BITACORA     │   ││ rol_id (FK)     │◄──────────┘
├─────────────────┤   ││ fecha_registro  │           │
│ id (PK)         │   ││ activo          │           │
│ accion          │   │└─────────────────┘           │
│ descripcion     │   │        │                     │
│ fecha_accion    │   │        │                     │
│ usuario_id (FK) │◄──┘        │                     │
│ rol_id (FK)     │◄───────────┘                     │
└─────────────────┘            │                     │
                               │                     │
┌─────────────────┐            │    ┌─────────────────┐
│   COMENTARIOS   │            │    │    REPORTES     │
├─────────────────┤            │    ├─────────────────┤
│ id (PK)         │            │    │ id (PK)         │
│ texto           │            │    │ descripcion     │
│ fecha_comentario│            │    │ ubicacion       │
│ usuario_id (FK) │◄───────────┼────┤ latitud         │
│ reporte_id (FK) │◄───────────┐    │ longitud        │
└─────────────────┘            │    │ foto            │
                               │    │ estado          │
┌─────────────────┐            │    │ fecha_reporte   │
│   REACCIONES    │            │    │ usuario_id (FK) │◄──┘
├─────────────────┤            │    │ tipo_problema_id│◄──────┘
│ id (PK)         │            │    │ (FK)            │
│ tipo            │            │    └─────────────────┘
│ fecha_reaccion  │            │              ▲
│ usuario_id (FK) │◄───────────┘              │
│ reporte_id (FK) │◄──────────────────────────┘
└─────────────────┘

┌─────────────────┐
│  ESTADISTICAS   │
├─────────────────┤
│ id (PK)         │
│ tipo_estadistica│
│ valor           │
│ fecha_calculo   │
│ metadata        │
└─────────────────┘
```

## 📊 Estructura Detallada de Tablas

### 1. 👥 Tabla: `usuarios`

| Campo | Tipo | Longitud | Nullable | Default | Descripción |
|-------|------|----------|----------|---------|-------------|
| **id** | INT | - | NO | AUTO_INCREMENT | Clave primaria |
| **nombre** | VARCHAR | 100 | NO | - | Nombre completo del usuario |
| **correo** | VARCHAR | 100 | NO | - | Email único del usuario |
| **password** | VARCHAR | 255 | NO | - | Contraseña encriptada (bcrypt) |
| **telefono** | VARCHAR | 20 | YES | NULL | Número de teléfono |
| **foto** | VARCHAR | 255 | YES | NULL | Ruta de la foto de perfil |
| **rol_id** | INT | - | NO | 2 | Clave foránea a `roles` |
| **fecha_registro** | TIMESTAMP | - | NO | CURRENT_TIMESTAMP | Fecha de creación |
| **activo** | BOOLEAN | - | NO | TRUE | Estado del usuario |

**Índices:**
- `PRIMARY KEY (id)`
- `UNIQUE KEY correo_unique (correo)`
- `INDEX idx_usuarios_rol (rol_id)`
- `INDEX idx_usuarios_activo (activo)`

### 2. 🏷️ Tabla: `roles`

| Campo | Tipo | Longitud | Nullable | Default | Descripción |
|-------|------|----------|----------|---------|-------------|
| **id** | INT | - | NO | AUTO_INCREMENT | Clave primaria |
| **descripcion** | VARCHAR | 50 | NO | - | Nombre del rol |
| **permisos** | TEXT | - | YES | NULL | Permisos JSON del rol |

**Datos por defecto:**
```sql
INSERT INTO roles (id, descripcion, permisos) VALUES
(1, 'Administrador', '{"admin": true, "read": true, "write": true, "delete": true}'),
(2, 'Usuario', '{"admin": false, "read": true, "write": true, "delete": false}');
```

**Índices:**
- `PRIMARY KEY (id)`
- `UNIQUE KEY descripcion_unique (descripcion)`

### 3. 🏷️ Tabla: `tipos_problema`

| Campo | Tipo | Longitud | Nullable | Default | Descripción |
|-------|------|----------|----------|---------|-------------|
| **id** | INT | - | NO | AUTO_INCREMENT | Clave primaria |
| **descripcion** | VARCHAR | 100 | NO | - | Tipo de problema |
| **activo** | BOOLEAN | - | NO | TRUE | Estado del tipo |

**Datos por defecto:**
```sql
INSERT INTO tipos_problema (descripcion) VALUES
('Falta de agua'),
('Agua turbia'),
('Agua contaminada'),
('Tubería rota'),
('Baja presión'),
('Mal sabor/olor'),
('Corte intermitente'),
('Infraestructura dañada');
```

**Índices:**
- `PRIMARY KEY (id)`
- `INDEX idx_tipos_activo (activo)`

### 4. 📋 Tabla: `reportes`

| Campo | Tipo | Longitud | Nullable | Default | Descripción |
|-------|------|----------|----------|---------|-------------|
| **id** | INT | - | NO | AUTO_INCREMENT | Clave primaria |
| **descripcion** | TEXT | - | NO | - | Descripción detallada |
| **ubicacion** | VARCHAR | 255 | NO | - | Dirección o referencia |
| **latitud** | DECIMAL | 10,8 | YES | NULL | Coordenada latitud |
| **longitud** | DECIMAL | 11,8 | YES | NULL | Coordenada longitud |
| **foto** | VARCHAR | 255 | YES | NULL | Ruta de la imagen |
| **estado** | ENUM | - | NO | 'pendiente' | Estado del reporte |
| **fecha_reporte** | TIMESTAMP | - | NO | CURRENT_TIMESTAMP | Fecha de creación |
| **usuario_id** | INT | - | NO | - | Clave foránea a `usuarios` |
| **tipo_problema_id** | INT | - | NO | - | Clave foránea a `tipos_problema` |

**Valores ENUM para `estado`:**
- `'pendiente'` - Reporte recién creado
- `'en_proceso'` - En revisión/atención
- `'resuelto'` - Problema solucionado

**Índices:**
- `PRIMARY KEY (id)`
- `INDEX idx_reportes_usuario (usuario_id)`
- `INDEX idx_reportes_tipo (tipo_problema_id)`
- `INDEX idx_reportes_estado (estado)`
- `INDEX idx_reportes_fecha (fecha_reporte)`
- `INDEX idx_reportes_geo (latitud, longitud)`

### 5. 💬 Tabla: `comentarios`

| Campo | Tipo | Longitud | Nullable | Default | Descripción |
|-------|------|----------|----------|---------|-------------|
| **id** | INT | - | NO | AUTO_INCREMENT | Clave primaria |
| **texto** | TEXT | - | NO | - | Contenido del comentario |
| **fecha_comentario** | TIMESTAMP | - | NO | CURRENT_TIMESTAMP | Fecha de creación |
| **usuario_id** | INT | - | NO | - | Clave foránea a `usuarios` |
| **reporte_id** | INT | - | NO | - | Clave foránea a `reportes` |

**Índices:**
- `PRIMARY KEY (id)`
- `INDEX idx_comentarios_usuario (usuario_id)`
- `INDEX idx_comentarios_reporte (reporte_id)`
- `INDEX idx_comentarios_fecha (fecha_comentario)`

### 6. ❤️ Tabla: `reacciones`

| Campo | Tipo | Longitud | Nullable | Default | Descripción |
|-------|------|----------|----------|---------|-------------|
| **id** | INT | - | NO | AUTO_INCREMENT | Clave primaria |
| **tipo** | ENUM | - | NO | 'like' | Tipo de reacción |
| **fecha_reaccion** | TIMESTAMP | - | NO | CURRENT_TIMESTAMP | Fecha de la reacción |
| **usuario_id** | INT | - | NO | - | Clave foránea a `usuarios` |
| **reporte_id** | INT | - | NO | - | Clave foránea a `reportes` |

**Valores ENUM para `tipo`:**
- `'like'` - Reacción positiva

**Índices:**
- `PRIMARY KEY (id)`
- `UNIQUE KEY unique_user_report_reaction (usuario_id, reporte_id)`
- `INDEX idx_reacciones_reporte (reporte_id)`
- `INDEX idx_reacciones_fecha (fecha_reaccion)`

### 7. 📝 Tabla: `bitacora`

| Campo | Tipo | Longitud | Nullable | Default | Descripción |
|-------|------|----------|----------|---------|-------------|
| **id** | INT | - | NO | AUTO_INCREMENT | Clave primaria |
| **accion** | VARCHAR | 100 | NO | - | Tipo de acción realizada |
| **descripcion** | TEXT | - | YES | NULL | Descripción detallada |
| **fecha_accion** | TIMESTAMP | - | NO | CURRENT_TIMESTAMP | Fecha de la acción |
| **usuario_id** | INT | - | NO | - | Usuario que realizó la acción |
| **rol_id** | INT | - | NO | - | Rol del usuario al momento |

**Tipos de acciones registradas:**
- `'USUARIO_REGISTRO'` - Nuevo usuario registrado
- `'USUARIO_LOGIN'` - Inicio de sesión
- `'REPORTE_CREADO'` - Nuevo reporte creado
- `'REPORTE_ACTUALIZADO'` - Reporte modificado
- `'COMENTARIO_CREADO'` - Nuevo comentario
- `'REACCION_AGREGADA'` - Nueva reacción
- `'ADMIN_CAMBIO_ROL'` - Cambio de rol de usuario

**Índices:**
- `PRIMARY KEY (id)`
- `INDEX idx_bitacora_usuario (usuario_id)`
- `INDEX idx_bitacora_fecha (fecha_accion)`
- `INDEX idx_bitacora_accion (accion)`

### 8. 📊 Tabla: `estadisticas`

| Campo | Tipo | Longitud | Nullable | Default | Descripción |
|-------|------|----------|----------|---------|-------------|
| **id** | INT | - | NO | AUTO_INCREMENT | Clave primaria |
| **tipo_estadistica** | VARCHAR | 100 | NO | - | Tipo de métrica |
| **valor** | DECIMAL | 15,4 | NO | - | Valor calculado |
| **fecha_calculo** | TIMESTAMP | - | NO | CURRENT_TIMESTAMP | Fecha de cálculo |
| **metadata** | JSON | - | YES | NULL | Datos adicionales |

**Tipos de estadísticas:**
- `'usuarios_totales'`
- `'reportes_totales'`
- `'reportes_pendientes'`
- `'reportes_resueltos'`
- `'promedio_reportes_usuario'`
- `'engagement_rate'`

**Índices:**
- `PRIMARY KEY (id)`
- `INDEX idx_estadisticas_tipo (tipo_estadistica)`
- `INDEX idx_estadisticas_fecha (fecha_calculo)`

## 🔗 Relaciones y Restricciones

### Relaciones Principales

#### usuarios → roles
```sql
ALTER TABLE usuarios 
ADD CONSTRAINT fk_usuarios_rol 
FOREIGN KEY (rol_id) REFERENCES roles(id) 
ON DELETE RESTRICT ON UPDATE CASCADE;
```

#### reportes → usuarios
```sql
ALTER TABLE reportes 
ADD CONSTRAINT fk_reportes_usuario 
FOREIGN KEY (usuario_id) REFERENCES usuarios(id) 
ON DELETE CASCADE ON UPDATE CASCADE;
```

#### reportes → tipos_problema
```sql
ALTER TABLE reportes 
ADD CONSTRAINT fk_reportes_tipo_problema 
FOREIGN KEY (tipo_problema_id) REFERENCES tipos_problema(id) 
ON DELETE RESTRICT ON UPDATE CASCADE;
```

#### comentarios → usuarios
```sql
ALTER TABLE comentarios 
ADD CONSTRAINT fk_comentarios_usuario 
FOREIGN KEY (usuario_id) REFERENCES usuarios(id) 
ON DELETE CASCADE ON UPDATE CASCADE;
```

#### comentarios → reportes
```sql
ALTER TABLE comentarios 
ADD CONSTRAINT fk_comentarios_reporte 
FOREIGN KEY (reporte_id) REFERENCES reportes(id) 
ON DELETE CASCADE ON UPDATE CASCADE;
```

#### reacciones → usuarios
```sql
ALTER TABLE reacciones 
ADD CONSTRAINT fk_reacciones_usuario 
FOREIGN KEY (usuario_id) REFERENCES usuarios(id) 
ON DELETE CASCADE ON UPDATE CASCADE;
```

#### reacciones → reportes
```sql
ALTER TABLE reacciones 
ADD CONSTRAINT fk_reacciones_reporte 
FOREIGN KEY (reporte_id) REFERENCES reportes(id) 
ON DELETE CASCADE ON UPDATE CASCADE;
```

#### bitacora → usuarios
```sql
ALTER TABLE bitacora 
ADD CONSTRAINT fk_bitacora_usuario 
FOREIGN KEY (usuario_id) REFERENCES usuarios(id) 
ON DELETE RESTRICT ON UPDATE CASCADE;
```

#### bitacora → roles
```sql
ALTER TABLE bitacora 
ADD CONSTRAINT fk_bitacora_rol 
FOREIGN KEY (rol_id) REFERENCES roles(id) 
ON DELETE RESTRICT ON UPDATE CASCADE;
```

## 📈 Optimizaciones y Rendimiento

### Índices Implementados

**Índices de Rendimiento:**
```sql
-- Búsquedas por ubicación geográfica
CREATE INDEX idx_reportes_geo ON reportes(latitud, longitud);

-- Filtros temporales frecuentes
CREATE INDEX idx_reportes_fecha_estado ON reportes(fecha_reporte, estado);
CREATE INDEX idx_comentarios_reporte_fecha ON comentarios(reporte_id, fecha_comentario);

-- Consultas de estadísticas
CREATE INDEX idx_usuarios_rol_activo ON usuarios(rol_id, activo);
CREATE INDEX idx_reportes_tipo_estado ON reportes(tipo_problema_id, estado);
```

### Consultas Optimizadas Frecuentes

**1. Reportes con Estadísticas:**
```sql
SELECT 
    r.*,
    u.nombre as usuario_nombre,
    tp.descripcion as tipo_problema,
    COUNT(DISTINCT c.id) as total_comentarios,
    COUNT(DISTINCT re.id) as total_reacciones
FROM reportes r
LEFT JOIN usuarios u ON r.usuario_id = u.id
LEFT JOIN tipos_problema tp ON r.tipo_problema_id = tp.id
LEFT JOIN comentarios c ON r.id = c.reporte_id
LEFT JOIN reacciones re ON r.id = re.reporte_id
GROUP BY r.id;
```

**2. Estadísticas Generales:**
```sql
SELECT 
    (SELECT COUNT(*) FROM usuarios WHERE activo = 1) as usuarios_activos,
    (SELECT COUNT(*) FROM reportes) as total_reportes,
    (SELECT COUNT(*) FROM reportes WHERE estado = 'pendiente') as reportes_pendientes,
    (SELECT COUNT(*) FROM comentarios) as total_comentarios,
    (SELECT COUNT(*) FROM reacciones) as total_reacciones;
```

**3. Top Usuarios Activos:**
```sql
SELECT 
    u.id, u.nombre, u.correo,
    COUNT(DISTINCT r.id) as total_reportes,
    COUNT(DISTINCT c.id) as total_comentarios,
    COUNT(DISTINCT re.id) as total_reacciones,
    (COUNT(DISTINCT r.id) + COUNT(DISTINCT c.id) + COUNT(DISTINCT re.id)) as puntuacion_total
FROM usuarios u
LEFT JOIN reportes r ON u.id = r.usuario_id
LEFT JOIN comentarios c ON u.id = c.usuario_id
LEFT JOIN reacciones re ON u.id = re.usuario_id
WHERE u.activo = 1
GROUP BY u.id
ORDER BY puntuacion_total DESC
LIMIT 10;
```

## 🛡️ Seguridad y Validaciones

### Restricciones de Integridad

**Validaciones a Nivel de Base de Datos:**
```sql
-- Email válido
ALTER TABLE usuarios ADD CONSTRAINT chk_email 
CHECK (correo REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- Coordenadas válidas
ALTER TABLE reportes ADD CONSTRAINT chk_latitud 
CHECK (latitud BETWEEN -90 AND 90);

ALTER TABLE reportes ADD CONSTRAINT chk_longitud 
CHECK (longitud BETWEEN -180 AND 180);

-- Estados válidos
ALTER TABLE reportes ADD CONSTRAINT chk_estado 
CHECK (estado IN ('pendiente', 'en_proceso', 'resuelto'));
```

### Procedimientos Almacenados

**1. Crear Reporte con Bitácora:**
```sql
DELIMITER //
CREATE PROCEDURE sp_crear_reporte(
    IN p_descripcion TEXT,
    IN p_ubicacion VARCHAR(255),
    IN p_latitud DECIMAL(10,8),
    IN p_longitud DECIMAL(11,8),
    IN p_foto VARCHAR(255),
    IN p_usuario_id INT,
    IN p_tipo_problema_id INT
)
BEGIN
    DECLARE v_reporte_id INT;
    
    START TRANSACTION;
    
    INSERT INTO reportes (descripcion, ubicacion, latitud, longitud, foto, usuario_id, tipo_problema_id)
    VALUES (p_descripcion, p_ubicacion, p_latitud, p_longitud, p_foto, p_usuario_id, p_tipo_problema_id);
    
    SET v_reporte_id = LAST_INSERT_ID();
    
    INSERT INTO bitacora (accion, descripcion, usuario_id, rol_id)
    SELECT 'REPORTE_CREADO', CONCAT('Reporte #', v_reporte_id, ' creado'), p_usuario_id, rol_id
    FROM usuarios WHERE id = p_usuario_id;
    
    COMMIT;
    
    SELECT v_reporte_id as reporte_id;
END //
DELIMITER ;
```

## 🔄 Migraciones y Versionado

### Scripts de Migración

**Versión 1.0 - Estructura Inicial:**
```sql
-- 001_crear_tablas_base.sql
-- Contiene creación de todas las tablas principales

-- 002_insertar_datos_iniciales.sql
-- Roles y tipos de problema por defecto

-- 003_crear_indices.sql
-- Índices de rendimiento

-- 004_crear_restricciones.sql
-- Claves foráneas y validaciones
```

### Control de Versiones de BD
```sql
CREATE TABLE schema_migrations (
    version VARCHAR(50) PRIMARY KEY,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 📊 Métricas de Base de Datos

### Información de Almacenamiento

| Tabla | Registros Estimados | Tamaño Aproximado | Crecimiento |
|-------|---------------------|-------------------|-------------|
| usuarios | 1,000 - 10,000 | 1-10 MB | Bajo |
| reportes | 10,000 - 100,000 | 50-500 MB | Alto |
| comentarios | 50,000 - 500,000 | 25-250 MB | Medio |
| reacciones | 20,000 - 200,000 | 5-50 MB | Medio |
| bitacora | 100,000 - 1,000,000 | 50-500 MB | Alto |

### Configuración Recomendada MySQL

```sql
-- my.cnf configuraciones recomendadas
[mysqld]
innodb_buffer_pool_size = 1G
innodb_log_file_size = 256M
max_connections = 200
query_cache_size = 64M
tmp_table_size = 64M
max_heap_table_size = 64M
```

## 🚀 Estado de Implementación

### ✅ Completamente Implementado
- [x] **Estructura de todas las tablas**
- [x] **Relaciones y claves foráneas**
- [x] **Índices de rendimiento**
- [x] **Validaciones y restricciones**
- [x] **Datos iniciales (roles, tipos de problema)**
- [x] **Modelos Sequelize sincronizados**
- [x] **Migraciones automáticas**

### 🔧 Pendiente para Producción
- [ ] **Configuración de backup automático**
- [ ] **Particionamiento de tablas grandes**
- [ ] **Optimización avanzada de consultas**
- [ ] **Configuración de réplicas de lectura**

## 📋 Comandos de Administración

### Backup de Base de Datos
```bash
# Backup completo
mysqldump -u root -p monitoreo_agua > backup_$(date +%Y%m%d).sql

# Backup solo estructura
mysqldump -u root -p --no-data monitoreo_agua > estructura.sql

# Backup solo datos
mysqldump -u root -p --no-create-info monitoreo_agua > datos.sql
```

### Restauración
```bash
mysql -u root -p monitoreo_agua < backup_20241011.sql
```

### Monitoreo de Rendimiento
```sql
-- Consultas lentas
SHOW PROCESSLIST;

-- Tamaño de tablas
SELECT 
    table_name,
    round(((data_length + index_length) / 1024 / 1024), 2) "DB Size in MB" 
FROM information_schema.tables 
WHERE table_schema = "monitoreo_agua";

-- Estado de índices
SHOW INDEX FROM reportes;
```

---

## 📝 Notas Importantes

1. **La base de datos está completamente estructurada** y lista para producción
2. **Todas las relaciones están implementadas** en el ORM Sequelize
3. **Los índices están optimizados** para las consultas más frecuentes
4. **Las validaciones** garantizan integridad de datos
5. **El sistema de auditoría** registra todas las acciones importantes

**Estado actual: ✅ PRODUCCIÓN READY**

---

*Documentación generada para el sistema de Monitoreo Comunitario de Fuentes de Agua*  
*Última actualización: Octubre 2024*
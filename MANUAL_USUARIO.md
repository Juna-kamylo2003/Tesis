# 📖 Manual de Usuario - Aplicación de Monitoreo de Fuentes de Agua

## 🎯 Introducción

Esta aplicación web permite a los ciudadanos reportar problemas relacionados con fuentes de agua en su comunidad y participar activamente en el monitoreo del recurso hídrico. La plataforma cuenta con dos tipos de usuarios: **Usuarios Regulares** y **Administradores**.

## 🔐 Acceso al Sistema

### Registro de Usuario
1. **Acceder a la aplicación** en `http://localhost:5173`
2. **Hacer clic en "Registrarse"** en la página principal
3. **Completar el formulario** con la siguiente información:
   - **Nombre completo**
   - **Correo electrónico** (debe ser único)
   - **Contraseña** (mínimo 6 caracteres)
   - **Teléfono** (opcional)
4. **Hacer clic en "Registrarse"**
5. **Iniciar sesión** con las credenciales creadas

### Inicio de Sesión
1. **Hacer clic en "Iniciar Sesión"**
2. **Ingresar credenciales:**
   - Correo electrónico
   - Contraseña
3. **Hacer clic en "Entrar"**

---

## 👤 Manual para Usuarios Regulares

### 🏠 Página Principal

#### Visualizar Reportes
- **Lista de reportes**: Ver todos los reportes públicos
- **Mapa interactivo**: Visualizar reportes por ubicación geográfica
- **Filtros disponibles**:
  - Por tipo de problema
  - Por estado (pendiente, en proceso, resuelto)
  - Por fecha
  - Por ubicación

#### Interactuar con Reportes
- **Ver detalles**: Hacer clic en cualquier reporte
- **Comentar**: Escribir comentarios en reportes
- **Reaccionar**: Dar "like" a reportes relevantes
- **Ver fotos**: Visualizar evidencia fotográfica

### 📋 Crear Nuevo Reporte

1. **Hacer clic en "Crear Reporte"** (botón principal)
2. **Completar el formulario**:
   - **Descripción**: Detalle completo del problema
   - **Ubicación**: Dirección o referencia del lugar
   - **Tipo de problema**: Seleccionar de la lista
   - **Fotografía**: Subir imagen del problema (opcional)
   - **Geolocalización**: Permitir ubicación automática o marcar en mapa
3. **Hacer clic en "Crear Reporte"**
4. **Confirmación**: El reporte aparecerá en la lista principal

### Tipos de Problemas Disponibles
- 💧 **Falta de agua** - Ausencia total del suministro
- 🚰 **Agua turbia** - Calidad visual deficiente
- 🦠 **Agua contaminada** - Sospecha de contaminación
- 🔧 **Tubería rota** - Infraestructura dañada
- 📉 **Baja presión** - Flujo insuficiente
- 🚱 **Mal sabor/olor** - Características organolépticas
- ⚡ **Corte intermitente** - Suministro irregular
- 🏗️ **Infraestructura dañada** - Problemas estructurales

### 👤 Gestión de Perfil

#### Acceder al Perfil
1. **Hacer clic en la foto de perfil** (esquina superior derecha)
2. **Seleccionar "Mi Perfil"**

#### Funciones del Perfil
- **Ver información personal**
- **Actualizar datos**:
  - Nombre
  - Teléfono
  - Fotografía de perfil
- **Ver mis reportes**: Lista de reportes creados
- **Estadísticas personales**:
  - Total de reportes creados
  - Comentarios realizados
  - Reacciones dadas

### 💬 Sistema de Comentarios

#### Comentar en Reportes
1. **Abrir un reporte** específico
2. **Scroll hacia abajo** hasta la sección de comentarios
3. **Escribir comentario** en el campo de texto
4. **Hacer clic en "Comentar"**

#### Gestionar Comentarios
- **Ver comentarios**: Todos los comentarios son públicos
- **Eliminar comentarios propios**: Solo tus propios comentarios

### ❤️ Sistema de Reacciones

#### Dar "Like" a Reportes
1. **Hacer clic en el ícono de corazón** ❤️ en cualquier reporte
2. **El corazón se llena** indicando tu reacción
3. **Hacer clic nuevamente** para quitar la reacción

### 🗺️ Uso de Mapas

#### Navegación en el Mapa
- **Zoom**: Usar controles + / - o rueda del mouse
- **Navegación**: Arrastrar para mover el mapa
- **Marcadores**: Hacer clic en marcadores para ver detalles del reporte

#### Filtros Geográficos
- **Buscar por ubicación**: Usar barra de búsqueda
- **Filtrar por zona**: Seleccionar área específica en el mapa

---

## 🛠️ Manual para Administradores

### 🏠 Panel Administrativo

#### Acceso al Panel Admin
1. **Iniciar sesión** con cuenta de administrador
2. **Hacer clic en "Panel Admin"** en el menú principal
3. **El dashboard administrativo** se abrirá con todas las funcionalidades

#### Navegación del Dashboard
```
Dashboard Principal
├── 👥 Gestión de Usuarios
├── 📋 Administración de Reportes
├── 📊 Estadísticas Avanzadas
└── 📝 Bitácora del Sistema
```

### 👥 Gestión de Usuarios

#### Ver Lista de Usuarios
- **Tabla completa** con todos los usuarios registrados
- **Información mostrada**:
  - ID, Nombre, Correo
  - Rol (Admin/Usuario)
  - Fecha de registro
  - Estado (Activo/Inactivo)

#### Funciones de Gestión
1. **Ver detalles**: Hacer clic en cualquier usuario
2. **Editar usuario**: Modificar información personal
3. **Cambiar rol**: Promover a admin o degradar a usuario
4. **Desactivar usuario**: Suspender cuenta temporalmente
5. **Eliminar usuario**: Borrar cuenta permanentemente

#### Estadísticas de Usuarios
- **Total de usuarios registrados**
- **Usuarios administradores**
- **Usuarios regulares**
- **Usuarios activos en el último mes**

### 📋 Administración de Reportes

#### Lista de Reportes
- **Vista completa** de todos los reportes del sistema
- **Filtros avanzados**:
  - Por estado
  - Por tipo de problema
  - Por rango de fechas
  - Por usuario
  - Por ubicación

#### Gestión de Reportes
1. **Ver detalles completos**: Información completa del reporte
2. **Cambiar estado**:
   - Pendiente → En Proceso
   - En Proceso → Resuelto
   - Resuelto → Pendiente (reapertura)
3. **Editar información**: Modificar descripción o categoría
4. **Eliminar reporte**: Borrar reportes inapropiados
5. **Ver ubicación en mapa**: Geolocalización exacta

#### Moderación de Contenido
- **Revisar fotografías** subidas por usuarios
- **Moderar comentarios** inapropiados
- **Gestionar reacciones** spam

### 📊 Estadísticas Avanzadas

#### Dashboard de Estadísticas
El sistema proporciona **14 tipos diferentes** de análisis:

1. **📈 Estadísticas Generales**
   - Total de usuarios, reportes, comentarios
   - Reportes por estado
   - Reportes de hoy, semana, mes
   - Tasa de actividad

2. **🏷️ Reportes por Tipo de Problema**
   - Gráfico de barras por categoría
   - Porcentajes de distribución
   - Tendencias por tipo

3. **👤 Análisis por Usuario**
   - Usuarios más activos
   - Promedio de reportes por usuario
   - Participación ciudadana

4. **🗺️ Análisis Geográfico**
   - Reportes por ubicación
   - Mapa de calor
   - Zonas más problemáticas

5. **📅 Análisis Temporal**
   - Tendencias por fecha
   - Estacionalidad
   - Picos de actividad

6. **🏆 Rankings de Usuarios**
   - Top usuarios por reportes
   - Top por comentarios
   - Top por engagement

7. **🕐 Análisis por Horas**
   - Patrones de uso diario
   - Horas pico de reportes

8. **📊 Análisis Cruzado Tipo+Fecha**
   - Evolución temporal por tipo
   - Tendencias específicas

9. **👥 Análisis Usuario+Tipo**
   - Preferencias por usuario
   - Especialización en tipos

10. **📈 Promedios y Tendencias**
    - Promedio de reportes/usuario
    - Usuarios activos vs totales

11. **💬 Reportes Más Comentados**
    - Mayor engagement comunitario
    - Temas de mayor interés

12. **❤️ Reportes Más Populares**
    - Mayor cantidad de reacciones
    - Contenido viral

13. **🔥 Usuarios Más Activos**
    - Puntuación total de actividad
    - Participación integral

14. **🗺️ Mapa de Calor Avanzado**
    - Densidad por coordenadas
    - Visualización geográfica avanzada

#### Exportación de Datos
- **Generar reportes** en formato Excel
- **Exportar estadísticas** para análisis externos
- **Filtros personalizables** para reportes específicos

### 📝 Bitácora del Sistema

#### Logs de Auditoría
- **Registro de todas las acciones** del sistema
- **Información registrada**:
  - Usuario que realizó la acción
  - Tipo de acción realizada
  - Fecha y hora exacta
  - Descripción detallada
  - Rol del usuario

#### Tipos de Acciones Registradas
- **Creación** de reportes, usuarios, comentarios
- **Modificación** de datos
- **Eliminación** de contenido
- **Cambios de rol** de usuarios
- **Inicio/cierre de sesión**
- **Acciones administrativas**

#### Filtros de Bitácora
- **Por usuario**: Ver acciones de usuario específico
- **Por fecha**: Rango temporal
- **Por tipo de acción**: Filtrar por actividad
- **Por rol**: Acciones de admin vs usuario

---

## 🔧 Funcionalidades Técnicas

### 📱 Características Móviles
- **Diseño responsive**: Funciona en móviles y tablets
- **Geolocalización**: GPS automático en dispositivos móviles
- **Cámara**: Captura directa de fotos desde móvil
- **Touch navigation**: Navegación táctil optimizada

### 🗺️ Mapas Avanzados
- **OpenStreetMap**: Mapas base gratuitos
- **Marcadores personalizados**: Íconos por tipo de problema
- **Popup informativos**: Detalles al hacer clic
- **Controles de zoom**: Navegación fluida
- **Búsqueda geográfica**: Buscar por dirección

### 📊 Visualizaciones
- **Gráficos interactivos**: Chart.js
- **Animaciones**: Transiciones suaves
- **Responsive charts**: Adaptables a pantalla
- **Múltiples tipos**: Barras, líneas, circulares, área

### 💾 Gestión de Datos
- **Caching local**: Mejor rendimiento
- **Sincronización**: Datos siempre actualizados
- **Validación**: Datos consistentes
- **Backup**: Seguridad de información

---

## ❓ Preguntas Frecuentes (FAQ)

### Para Usuarios Regulares

**P: ¿Puedo crear reportes sin registro?**
R: No, es necesario registrarse para crear reportes y participar en la comunidad.

**P: ¿Los reportes son públicos?**
R: Sí, todos los reportes son visibles para toda la comunidad.

**P: ¿Puedo editar mis reportes?**
R: Los usuarios regulares no pueden editar reportes una vez creados. Contacta a un administrador.

**P: ¿Cómo elimino mi cuenta?**
R: Contacta a un administrador para gestionar la eliminación de tu cuenta.

**P: ¿Puedo subir videos?**
R: Actualmente solo se permiten fotografías en formato JPG, PNG o GIF.

### Para Administradores

**P: ¿Cómo asigno rol de administrador?**
R: Desde la gestión de usuarios, selecciona un usuario y cambia su rol a "Administrador".

**P: ¿Puedo recuperar reportes eliminados?**
R: Los reportes eliminados no se pueden recuperar. Se recomienda cambiar estado en lugar de eliminar.

**P: ¿Cómo exporto las estadísticas?**
R: En el dashboard de estadísticas, usa el botón "Exportar" para generar archivos Excel.

**P: ¿Puedo filtrar la bitácora?**
R: Sí, la bitácora tiene filtros por usuario, fecha, tipo de acción y rol.

---

## 🆘 Soporte y Contacto

### Problemas Técnicos
- **Errores de carga**: Verificar conexión a internet
- **Problemas de login**: Verificar credenciales
- **Mapas no cargan**: Permitir ubicación en el navegador
- **Fotos no suben**: Verificar formato y tamaño de archivo

### Reportar Bugs
1. **Documentar el problema** detalladamente
2. **Incluir pasos** para reproducir el error
3. **Especificar navegador** y dispositivo usado
4. **Contactar al administrador** del sistema

### Solicitudes de Funcionalidades
- **Enviar sugerencias** de mejoras
- **Proponer nuevos tipos** de problemas
- **Solicitar reportes** específicos
- **Feedback** sobre usabilidad

---

*Manual actualizado: Octubre 2024*  
*Versión del sistema: 1.0*

---

## 📋 Checklist de Uso Rápido

### Para Nuevo Usuario
- [ ] Registrarse en el sistema
- [ ] Completar perfil personal
- [ ] Explorar reportes existentes
- [ ] Crear primer reporte
- [ ] Comentar en reportes relevantes

### Para Administrador
- [ ] Revisar reportes nuevos diariamente
- [ ] Actualizar estados de reportes
- [ ] Revisar estadísticas semanalmente
- [ ] Moderar contenido inapropiado
- [ ] Exportar reportes mensualmente

---

*Este manual cubre todas las funcionalidades actuales del sistema. Para funcionalidades futuras, consultar actualizaciones.*
# Backend Project

This project is a backend application built with TypeScript, utilizing Express and Sequelize to manage a relational database. It provides a RESTful API for managing various resources including users, roles, problem types, reports, comments, statistics, and log entries.

## Project Structure

```
backend-project
├── src
│   ├── controller
│   │   ├── BitacoraController.ts
│   │   ├── ComentarioController.ts
│   │   ├── EstadisticaController.ts
│   │   ├── ReporteController.ts
│   │   ├── RolController.ts
│   │   ├── TipoProblemaController.ts
│   │   └── UsuarioController.ts
│   ├── db
│   │   └── database.ts
│   ├── middlewares
│   │   └── errorHandler.ts
│   ├── model
│   │   ├── Bitacora.ts
│   │   ├── Comentario.ts
│   │   ├── Estadistica.ts
│   │   ├── Reporte.ts
│   │   ├── Rol.ts
│   │   ├── TipoProblema.ts
│   │   └── Usuario.ts
│   ├── routes
│   │   ├── bitacora.routes.ts
│   │   ├── comentario.routes.ts
│   │   ├── estadistica.routes.ts
│   │   ├── reporte.routes.ts
│   │   ├── rol.routes.ts
│   │   ├── tipoProblema.routes.ts
│   │   └── usuario.routes.ts
│   ├── index.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Features

- **User Management**: Create, read, update, and delete users.
- **Role Management**: Manage user roles with CRUD operations.
- **Problem Types**: Define and manage different types of problems.
- **Reports**: Create and manage reports associated with users and problems.
- **Comments**: Add comments to reports for additional context.
- **Statistics**: Retrieve statistics related to users, reports, and comments.
- **Bitacora**: Maintain a log of actions performed within the application.

## Getting Started

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd backend-project
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Configure the database**: Update the database connection settings in `src/db/database.ts`.

4. **Run the application**:
   ```
   npm run start
   ```

5. **API Documentation**: Refer to the individual controller files for detailed API endpoints and usage.

## Technologies Used

- TypeScript
- Express
- Sequelize
- Node.js

## License

This project is licensed under the MIT License.
# Komunidad - Sistema de Gestión de Consorcios

Sistema completo de gestión de consorcios con acceso web para administradores, propietarios, inquilinos y proveedores.

## 🏗️ Arquitectura del Proyecto

```
komunidad/
├── frontend/          # Aplicación web Next.js + React
├── backend/           # API REST Node.js + Express
├── docs/              # Documentación del proyecto
└── docker-compose.yml # Configuración de contenedores
```

## 🚀 Stack Tecnológico

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Estilos**: Tailwind CSS
- **Estado**: React Context + Hooks
- **Formularios**: React Hook Form
- **HTTP Client**: Axios
- **Notificaciones**: React Toastify

### Backend
- **Runtime**: Node.js 20
- **Framework**: Express.js
- **Base de Datos**: PostgreSQL 15
- **ORM**: Sequelize
- **Autenticación**: JWT + bcrypt
- **Validación**: Express Validator
- **Emails**: Nodemailer
- **WebSockets**: Socket.io

### DevOps
- **Contenedores**: Docker + Docker Compose
- **Almacenamiento**: AWS S3 / Local Storage
- **Cache**: Redis

## 📋 Requisitos Previos

- Node.js >= 20.x
- Docker >= 24.x
- Docker Compose >= 2.x
- PostgreSQL >= 15.x (si no se usa Docker)

## ⚙️ Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd administracion_consorcios
```

### 2. Configurar variables de entorno

**Backend:**
```bash
cd backend
cp .env.example .env
# Editar .env con tus configuraciones
```

**Frontend:**
```bash
cd frontend
cp .env.local.example .env.local
# Editar .env.local con tus configuraciones
```

### 3. Levantar con Docker (Recomendado)

```bash
docker-compose up -d
```

Esto levantará:
- Frontend en `http://localhost:3000`
- Backend en `http://localhost:5000`
- PostgreSQL en `localhost:5432`
- Redis en `localhost:6379`

### 4. Instalación manual

**Backend:**
```bash
cd backend
npm install
npm run migrate
npm run seed
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 👥 Tipos de Usuario

### 1. SuperAdmin
- Gestión de administradores de consorcios
- Configuración global del sistema
- Auditoría completa
- Soporte técnico

### 2. Administrador de Consorcio
- Gestión financiera (expensas, cobranzas)
- Gestión de unidades funcionales
- Comunicaciones con propietarios/inquilinos
- Gestión de proveedores y trabajos
- Convocatoria de asambleas

### 3. Propietario
- Visualización de expensas
- Historial de pagos
- Participación en asambleas y votaciones
- Reserva de amenities
- Comunicación con administrador

### 4. Inquilino
- Consulta de expensas
- Avisos del edificio
- Reclamos y solicitudes
- Información de servicios

### 5. Proveedor/Gremio
- Carga de presupuestos
- Gestión de órdenes de trabajo
- Facturación
- Calendario de trabajos

## 🔐 Seguridad

- Autenticación JWT con refresh tokens
- Bcrypt para hash de contraseñas
- Validación de entrada en todos los endpoints
- Rate limiting
- CORS configurado
- Auditoría de acciones críticas

## 📱 Funcionalidades Principales

### Gestión Financiera
- Liquidación mensual de expensas
- Gestión de cobranzas
- Control de morosidad
- Reportes contables
- Integración con medios de pago

### Comunicación
- Avisos generales
- Mensajes directos
- Votaciones online
- Notificaciones push/email
- Chat en tiempo real

### Documentación
- Almacenamiento de documentos
- Actas de asamblea
- Reglamentos
- Seguros y contratos

### Amenities
- Sistema de reservas
- Calendario de disponibilidad
- Reglamentos de uso

### Proveedores
- Directorio de proveedores
- Gestión de presupuestos
- Órdenes de trabajo
- Evaluación de servicios

## 📊 Base de Datos

El esquema de base de datos incluye:
- users (usuarios del sistema)
- buildings (consorcios)
- units (unidades funcionales)
- expenses (expensas)
- payments (pagos)
- communications (comunicaciones)
- documents (documentos)
- amenities (espacios comunes)
- work_orders (órdenes de trabajo)
- audit_logs (auditoría)

Ver `/docs/database-schema.md` para detalles completos.

## 🧪 Testing

```bash
# Backend
cd backend
npm test
npm run test:coverage

# Frontend
cd frontend
npm test
npm run test:e2e
```

## 📖 Documentación

- [Guía de API](/docs/api-documentation.md)
- [Esquema de Base de Datos](/docs/database-schema.md)
- [Flujos de Usuario](/docs/user-flows.md)
- [Matriz de Permisos](/docs/permissions-matrix.md)

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit los cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto es privado y confidencial.

## 👨‍💻 Contacto

Soporte: soporte@komunidad.com

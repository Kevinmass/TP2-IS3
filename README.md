# Proyecto Base IS3 - API Buenas Vibras

## Descripción del Proyecto

Este proyecto es una implementación de la **API Buenas Vibras**, una aplicación web para gestionar frases motivacionales. Desarrollada como parte del curso de Ingeniería de Software 3 (IS3), la aplicación permite a los usuarios obtener frases motivacionales aleatorias y agregar nuevas frases a la colección.

### Características Principales

- **API REST**: Endpoints para obtener y crear frases motivacionales
- **Base de Datos PostgreSQL**: Persistencia de datos con Sequelize ORM
- **Interfaz Web**: Frontend simple para interactuar con la API
- **Contenedorización**: Configuración Docker completa para entornos QA y Producción
- **Metodología Ágil**: Desarrollo siguiendo principios de Agile

## Estructura del Proyecto

```
Proyecto-Base-IS3/
├── decisiones.md          # Documentación de decisiones metodológicas y técnicas
├── evidencias/            # Capturas de pantalla del proyecto
├── quote-app/            # Aplicación principal
│   ├── server.js         # Servidor Express
│   ├── package.json      # Dependencias Node.js
│   ├── docker-compose.yml # Configuración Docker
│   ├── Dockerfile        # Imagen Docker
│   ├── public/           # Archivos estáticos del frontend
│   ├── config/           # Configuración de base de datos
│   └── migrations/       # Migraciones Sequelize
└── README.md             # Este archivo
```

## Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Base de Datos**: PostgreSQL
- **ORM**: Sequelize
- **Contenedorización**: Docker, Docker Compose
- **Control de Versiones**: Git, Azure DevOps
- **Metodología**: Agile

## Instalación y Ejecución

### Prerrequisitos

- Docker 20.10+
- Docker Compose 2.12+
- Node.js 16+ (opcional, para desarrollo local)

### Configuración con Docker

1. **Clonar el repositorio**:
   ```bash
   git clone <url-del-repositorio>
   cd Proyecto-Base-IS3/quote-app
   ```

2. **Construir y ejecutar los contenedores**:
   ```bash
   docker-compose up -d --build
   ```

3. **Acceder a la aplicación**:
   - **QA**: http://localhost:3001
   - **Producción**: http://localhost:3000

### Desarrollo Local

1. **Instalar dependencias**:
   ```bash
   cd quote-app
   npm install
   ```

2. **Configurar variables de entorno** (crear archivo `.env`):
   ```
   DB_HOST=localhost
   DB_NAME=quotes_db
   DB_USER=your_user
   DB_PASSWORD=your_password
   PORT=3000
   ```

3. **Ejecutar la aplicación**:
   ```bash
   npm start
   ```

## API Endpoints

### GET /api/quotes
Obtiene todas las frases motivacionales almacenadas.

**Respuesta**:
```json
[
  "La perseverancia es la clave del éxito.",
  "Cada día es una nueva oportunidad.",
  "Cree en ti mismo y todo será posible."
]
```

### POST /api/quotes
Crea una nueva frase motivacional.

**Cuerpo de la solicitud**:
```json
{
  "text": "Tu nueva frase motivacional aquí"
}
```

**Respuestas**:
- `201`: Frase creada exitosamente
- `400`: Texto requerido o inválido
- `500`: Error interno del servidor

### GET /health
Verifica el estado de salud de la aplicación.

## Equipos y Metodología

### Metodología
- **Agile**: Desarrollo iterativo con sprints de 2 semanas
- **Equipos**: Default Team (gestión), Dev Team (desarrollo)

### Work Items
- **Epic**: API de frases motivacionales
- **User Stories**:
  - Obtener frase motivacional aleatoria
  - Crear y guardar nuevas frases
  - Ver todas las frases

## Problemas Conocidos

1. **Random Quote Issue**: La funcionalidad de frases aleatorias puede devolver la misma frase repetidamente debido a la implementación en el frontend.
2. **POST Error**: En algunos casos, la creación de nuevas frases falla con error 500.

## Evidencias

Las capturas de pantalla del proyecto se encuentran en el directorio `evidencias/`, incluyendo:
- Interfaz de usuario
- Pruebas de funcionalidad
- Configuración de entornos

## Contribución

Este proyecto fue desarrollado como parte de un curso académico. Para contribuciones o mejoras, por favor contactar al equipo de desarrollo.

## Licencia

Este proyecto es de uso académico y no tiene licencia específica asignada.

---

**Proyecto**: API Buenas Vibras
**Plataforma**: Azure DevOps
**URL**: https://dev.azure.com/MASSHOLDER-OPS/API-Buenas-Vibras

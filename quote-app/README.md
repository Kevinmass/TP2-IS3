# Quote App - API de Frases Motivacionales

Aplicación Node.js con Express que proporciona una API REST para gestionar frases motivacionales, junto con una interfaz web simple para interactuar con ella.

## Arquitectura

- **Backend**: Servidor Express.js con Sequelize ORM
- **Base de Datos**: PostgreSQL
- **Frontend**: HTML/CSS/JavaScript vanilla
- **Contenedorización**: Docker y Docker Compose

## Requisitos Previos

- Docker 20.10+
- Docker Compose 2.12+
- Node.js 16+ (para desarrollo local)

## Instalación y Configuración

### Usando Docker (Recomendado)

1. **Construir y ejecutar los servicios**:
   ```bash
   docker-compose up -d --build
   ```

2. **Acceder a la aplicación**:
   - **Entorno QA**: http://localhost:3001
   - **Entorno Producción**: http://localhost:3000

### Desarrollo Local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**:
   Crear un archivo `.env` en la raíz del proyecto:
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
Obtiene todas las frases motivacionales.

**Respuesta** (200):
```json
[
  "La perseverancia es la clave del éxito.",
  "Cada día es una nueva oportunidad."
]
```

### POST /api/quotes
Crea una nueva frase motivacional.

**Cuerpo**:
```json
{
  "text": "Tu frase motivacional aquí"
}
```

**Respuestas**:
- `201`: Frase creada exitosamente
- `400`: Texto requerido o inválido
- `500`: Error interno del servidor

### GET /health
Verifica el estado de la aplicación.

**Respuesta** (200):
```json
{
  "status": "healthy",
  "timestamp": "2025-11-10T12:37:38.000Z"
}
```

## Gestión de Base de Datos

### Conectar a PostgreSQL

**Entorno QA**:
```bash
docker exec -it quote-app_db_qa_1 psql -U qa_user -d app_qa
```

**Entorno Producción**:
```bash
docker exec -it quote-app_db_prod_1 psql -U prod_user -d app_prod
```

### Migraciones Sequelize

Para ejecutar migraciones manualmente:
```bash
npx sequelize-cli db:migrate
```

## Comandos Útiles

```bash
# Ver estado de contenedores
docker-compose ps

# Ver logs en tiempo real
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs app_qa

# Detener servicios
docker-compose down

# Reconstruir y reiniciar
docker-compose up -d --build

# Limpiar volúmenes
docker-compose down -v
```

## Estructura del Proyecto

```
quote-app/
├── server.js              # Servidor principal
├── package.json           # Dependencias y scripts
├── docker-compose.yml     # Configuración multi-entorno
├── Dockerfile             # Imagen Docker
├── public/                # Archivos estáticos
│   ├── index.html        # Interfaz web
│   ├── app.js            # Lógica frontend
│   └── styles.css        # Estilos CSS
├── config/                # Configuración Sequelize
├── migrations/            # Migraciones de BD
└── README.md             # Este archivo
```

## Funcionalidades

- ✅ Obtener frases motivacionales aleatorias
- ✅ Agregar nuevas frases a la colección
- ✅ Interfaz web responsive
- ✅ Persistencia en PostgreSQL
- ✅ Configuración Docker para QA/Prod
- ✅ Health check endpoint

## Problemas Conocidos

1. **Frases Aleatorias**: La selección aleatoria se realiza en el frontend, lo que puede causar repeticiones si el conjunto de datos es pequeño.
2. **Error POST**: En ocasiones, la creación de frases falla con error 500 debido a problemas de conexión a BD.

## Desarrollo

Para contribuir al desarrollo:

1. Clonar el repositorio
2. Crear rama feature: `git checkout -b feature/nueva-funcionalidad`
3. Realizar cambios
4. Ejecutar pruebas
5. Hacer commit y push
6. Crear Pull Request

## Licencia

Proyecto académico - Sin licencia específica.

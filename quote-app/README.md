# Aplicación de Frases 

## Requisitos Previos
- Docker 20.10+
- Docker Compose 2.12+
- Cuenta en Docker Hub

## 🛠️ Construcción de Imágenes

**Imagen de desarrollo:**
```bash
docker build -t usuario/app:dev .
```

**Imagen de producción:**
```bash
docker build -t usuario/app:v1.0 .
```

## 🚀 Ejecución de Entornos

**Levantar ambiente completo (QA + PROD):**
```bash
# Primero construir las imágenes
docker-compose build

# Luego iniciar los contenedores
docker-compose up -d

# O en un solo paso:
docker-compose up -d --build
```

**Ver logs en tiempo real:**
```bash
docker-compose logs -f
```

## 🔌 Acceso a la Aplicación
| Entorno | URL               | Puerto |
|---------|-------------------|--------|
| QA      | http://localhost:3001 | 3001   |
| PROD    | http://localhost:3000 | 3000   |

## 📦 Conexión a Bases de Datos
```bash
# QA
docker exec -it quote-app_db_qa_1 psql -U qa_user -d app_qa

# PROD
docker exec -it quote-app_db_prod_1 psql -U prod_user -d app_prod
```

## 🔍 Verificación de Funcionamiento
1. Ejecutar test de salud:
```bash
docker-compose ps
```
2. Verificar logs de migraciones:
```bash
docker logs quote-app_app_qa_1
```

## 🏷️ Estrategia de Versiones
- `dev`: Última versión en desarrollo
- `v1.0`: Versión estable actual

⚠️ **Importante:** Las credenciales de los entornos se configuran mediante variables en docker-compose.yml

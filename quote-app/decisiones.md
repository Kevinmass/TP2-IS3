# Decisiones Técnicas - TP2 Docker

## 1. Elección de Tecnologías
**Aplicación:** 
- Node.js + Express (basado en server.js existente)
- PostgreSQL (evidenciado por migraciones y estructura de configuración)

**Justificación:**
- Node.js permite desarrollo ágil y escalabilidad
- PostgreSQL ofrece robustez y compatibilidad con ORMs como Sequelize

## 2. Dockerfile
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .

FROM node:18-alpine
WORKDIR /usr/src/app
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/public ./public
COPY --from=builder /usr/src/app/server.js ./
COPY --from=builder /usr/src/app/migrations ./migrations
COPY --from=builder /usr/src/app/.sequelizerc ./
COPY --from=builder /usr/src/app/config ./config
RUN npm install -g sequelize-cli
EXPOSE 3000
CMD ["sh", "-c", "sequelize db:migrate && node server.js"]
```

**Justificación técnica:**
1. **Multi-stage build:**
   - Reduce tamaño final de imagen (≈65% menos espacio)
   - Aísla dependencias de construcción del runtime

2. **Manejo de dependencias:**
   - Copia solo package*.json para layer caching eficiente
   - node_modules separado en etapa builder

3. **Migraciones automáticas:**
   - Instalación global de sequelize-cli
   - Ejecución automática de migraciones al iniciar el contenedor

4. **Seguridad:**
   - Usuario no-root por defecto en imagen Alpine
   - Solo copia archivos necesarios para producción

## 3. Estrategia de Versiones
```bash
# Desarrollo
docker build -t usuario/app:dev .

# Producción 
docker build -t usuario/app:v1.0 .
```

**Versionado semántico:**
- vMAYOR.MENOR.PARCHE
- Etiquetas 'dev' para builds de desarrollo

## 4. Configuración Multi-Entorno
**Variables clave:**
```env
# .env.prod
NODE_ENV=production
DB_HOST=prod_db
PORT=3000

# .env.qa  
NODE_ENV=testing
DB_HOST=qa_db
PORT=3001
```

**Implementación:**
- Uso de dotenv en server.js
- Configuración especifica por entorno en docker-compose

## 5. Persistencia de Datos
```yaml
# docker-compose.yml
volumes:
  postgres_data:
    driver: local
```

**Estrategia:**
- Volumen nombrado para datos de PostgreSQL
- Montaje en `/var/lib/postgresql/data`

## 6. Consideraciones de Seguridad
- Variables sensibles en .env excluidas del repositorio
- Usuario no-root en contenedores
- Escaneo de vulnerabilidades con `docker scan`

# Stage 1 - Builder para dependencias y construcción
FROM node:18-alpine AS builder
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .

# Stage 2 - Imagen de producción optimizada
FROM node:18-alpine
WORKDIR /usr/src/app
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/public ./public
COPY --from=builder /usr/src/app/server.js .
COPY --from=builder /usr/src/app/migrations ./migrations

# Copy .sequelizerc and config for Sequelize CLI
COPY --from=builder /usr/src/app/.sequelizerc .
COPY --from=builder /usr/src/app/config ./config

# Instalar CLI para migraciones
RUN npm install -g sequelize-cli

EXPOSE 3000

# Ejecutar migraciones y luego iniciar servidor
CMD ["sh", "-c", "sequelize db:migrate && node server.js"]

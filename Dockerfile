# Etapa 1: Compilación de React/Vite
FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Etapa 2: Servidor web ultra liviano
FROM nginx:alpine AS runtime
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
RUN apk update && apk upgrade --no-cache

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
# ====== STAGE 1: Build Angular app ======
FROM node:20-alpine AS build

# Imposta directory di lavoro
WORKDIR /app

# Copia package.json e installa dipendenze
COPY package*.json ./
RUN npm install

# Copia il resto del codice
COPY . .

# Esegui la build di produzione
RUN npm run build -- --configuration=production

# ====== STAGE 2: Serve con Nginx ======
FROM nginx:alpine

# Rimuovi i file di default di Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copia la build Angular dal primo stage
COPY --from=build /app/dist/* /usr/share/nginx/html/

# Copia (opzionale) una configurazione personalizzata di Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Espone la porta 80
EXPOSE 80

# Avvia Nginx
CMD ["nginx", "-g", "daemon off;"]

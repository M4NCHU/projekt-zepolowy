# --- build stage ---
FROM node:18 AS build
WORKDIR /app

# Kopiujemy tylko manifesty, aby zcache'ować warstwę zależności
COPY package*.json ./

# Instalacja deterministyczna (czyta package-lock.json)
# - brak audytu i fund, szybszy build
RUN npm ci --no-audit --no-fund

# Reszta źródeł
COPY . .

# (opcjonalnie, gdy build ma mało RAM w CI)
# ENV NODE_OPTIONS=--max-old-space-size=4096

# Produkcyjny build CRA
RUN npm run build

# --- run stage ---
FROM nginx:alpine

# Kopiujemy zbudowane pliki
COPY --from=build /app/build /usr/share/nginx/html

# Konfiguracja SPA fallback (ważne dla routingu po stronie klienta)
# Jeśli już masz własny nginx.conf, upewnij się, że ma try_files ... /index.html.
# Ten blok tworzy domyślny serwer z fallbackiem:
RUN printf 'server {\n\
    listen 80;\n\
    server_name _;\n\
    root /usr/share/nginx/html;\n\
    location / {\n\
    try_files $uri /index.html;\n\
    }\n\
    }\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

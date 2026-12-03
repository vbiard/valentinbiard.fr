# Dependencies, installed from the lockfile (shared by dev and prod)
FROM node:26.7.0-alpine3.24 AS deps
WORKDIR /opt/vitepress
COPY package.json package-lock.json ./
RUN npm ci
ENV PATH="/opt/vitepress/node_modules/.bin:${PATH}"

# Development server with hot reload (site/ is bind-mounted by compose.dev.yaml)
FROM deps AS dev
USER 1000:1000
EXPOSE 80
CMD ["vitepress", "dev", "site", "--port", "80"]

# Static build
FROM deps AS build
COPY site ./site
RUN vitepress build site

# Production: static files served by nginx
FROM nginx:1.31.6-alpine3.24-slim AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /opt/vitepress/site/.vitepress/dist /usr/share/nginx/html
EXPOSE 80

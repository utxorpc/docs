FROM node:22.24.0-alpine AS build

WORKDIR /code

COPY ./package.json ./package.json
COPY ./package-lock.json ./package-lock.json

RUN npm ci --loglevel warn

COPY . ./

RUN npm run build

FROM nginxinc/nginx-unprivileged:1.31.7-alpine

# PORT and GRPCUI_URL are read when the container starts.
ENV PORT=3000
ENV GRPCUI_URL=http://127.0.0.1:8081

COPY ./nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /code/out /usr/share/nginx/html

EXPOSE 3000

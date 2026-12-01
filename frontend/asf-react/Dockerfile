FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tools ./tools
RUN npm install --no-audit --no-fund
COPY .babelrc eslint.config.mjs webpack.config.prod.js .env.production ./
COPY src ./src
RUN npm run build

FROM nginx:stable-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

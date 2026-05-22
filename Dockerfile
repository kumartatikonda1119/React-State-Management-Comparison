FROM node:20-alpine AS build
WORKDIR /app
COPY redux-version/package*.json ./
RUN npm install
COPY redux-version/ ./
RUN npm run build

FROM nginx:alpine
RUN apk add --no-cache curl
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

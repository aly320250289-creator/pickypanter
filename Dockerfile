FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./server.ts
COPY --from=builder /app/index.js ./index.js
COPY --from=builder /app/api ./api
COPY --from=builder /app/data ./data
COPY --from=builder /app/*.html ./
COPY --from=builder /app/css ./css
COPY --from=builder /app/js ./js

EXPOSE 3000
CMD ["npm", "start"]

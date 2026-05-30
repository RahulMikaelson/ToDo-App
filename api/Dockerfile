# =========================
# Builder Stage
# =========================
FROM node:22-alpine AS builder

WORKDIR /opt/todo

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build


# =========================
# Production Dependencies
# =========================
FROM node:22-alpine AS deps

WORKDIR /opt/todo

COPY package*.json ./

RUN npm install --omit=dev


# =========================
# Final Stage
# =========================
FROM node:22-alpine

WORKDIR /opt/todo

COPY --from=deps /opt/todo/node_modules ./node_modules

COPY --from=builder /opt/todo/dist ./dist

COPY package*.json ./

EXPOSE 3000

CMD ["node", "dist/index.js"]
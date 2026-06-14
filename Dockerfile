FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev
# Why npm ci instead of npm install? ci installs exactly what's in package-lock.json — deterministic, faster, and correct for production builds.

COPY /src ./src/

EXPOSE 3000

CMD ["node", "src/index.js"]

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# ✅ IMPORTANT: generate prisma client ONLY
RUN npx prisma generate

EXPOSE 3000
CMD ["npm", "run", "dev"]

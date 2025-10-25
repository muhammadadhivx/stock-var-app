FROM node:18-alpine

WORKDIR /app

# Copy package.json & install dependencies
COPY package*.json ./
RUN npm install

# Copy all frontend source code
COPY . .

# Build React
RUN npm run build

# Serve build using serve
RUN npm install -g serve
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]

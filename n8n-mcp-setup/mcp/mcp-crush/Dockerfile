FROM node:20-bookworm-slim

RUN apt-get update && apt-get install -y \
    git \
    curl \
    ca-certificates \
    build-essential \
    python3 \
    python3-pip \
    python3-venv \
    golang \
    default-jdk \
    maven \
    gradle \
    unzip \
    && rm -rf /var/lib/apt/lists/*

# Install crush globally
RUN npm install -g @charmland/crush

WORKDIR /app

COPY package.json .
RUN npm install

COPY . .

EXPOSE 3333


CMD ["node", "server.js"]

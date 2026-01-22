FROM node:20-slim

# Install system deps
RUN apt-get update && \
    apt-get install -y git curl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# Install crush globally
RUN npm install -g @charmland/crush

# Optional sanity check (won't fail build)
RUN crush --version || true

WORKDIR /app

RUN chmod -R 777 /app/ || true
RUN chmod -R 777 /app/* || true

CMD ["sh"]

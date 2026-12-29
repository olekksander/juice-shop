FROM node:14 AS build
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev

FROM debian:latest
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssh-server \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=build /app /app
EXPOSE 22
CMD ["/usr/sbin/sshd", "-D"]

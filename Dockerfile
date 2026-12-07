# Build frontend and backend
FROM node:22 AS build

# Install Java
RUN apt-get update && apt-get install -y openjdk-17-jdk-headless

WORKDIR /app

COPY . .

# Build frontend
WORKDIR /app/frontend
RUN npm ci
RUN npm run build

# Build backend
WORKDIR /app
RUN chmod +x gradlew
RUN ./gradlew bootJar --no-daemon

# Run application
FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /app/build/libs/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
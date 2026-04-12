#!/bin/bash

# AadhaarConnect Backend - Service Startup Script
# This script starts all microservices for local development

set -e

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/aadhaarConnect" && pwd)"
INFRA_SERVER_JAR="$PROJECT_DIR/infra-server/target/infra-server-1.0.0-SNAPSHOT.jar"
IDENTITY_SERVICE_JAR="$PROJECT_DIR/identity-service/target/identity-service-1.0.0-SNAPSHOT.jar"
OIDC_SERVICE_JAR="$PROJECT_DIR/oidc-service/target/oidc-service-1.0.0-SNAPSHOT.jar"

echo "================================================"
echo "AadhaarConnect Backend - Service Startup"
echo "================================================"

# Check if JARs exist
if [ ! -f "$INFRA_SERVER_JAR" ]; then
    echo "❌ JAR files not found. Building project..."
    cd "$PROJECT_DIR"
    ./mvnw clean package -DskipTests -q
    echo "✅ Build completed"
fi

# Kill existing Java processes
echo "🛑 Cleaning up existing Java processes..."
pkill -f "infra-server" 2>/dev/null || true
pkill -f "identity-service" 2>/dev/null || true
pkill -f "oidc-service" 2>/dev/null || true
sleep 2

# Start services
echo ""
echo "🚀 Starting services..."
echo ""

# Start Infra Server (Gateway + Config Server)
echo "Starting Infra Server (Port 9000)..."
java -jar "$INFRA_SERVER_JAR" > /tmp/infra-server.log 2>&1 &
INFRA_PID=$!
echo "✅ Infra Server started (PID: $INFRA_PID)"

sleep 3

# Start Identity Service
echo "Starting Identity Service (Port 8081)..."
java -jar "$IDENTITY_SERVICE_JAR" > /tmp/identity-service.log 2>&1 &
IDENTITY_PID=$!
echo "✅ Identity Service started (PID: $IDENTITY_PID)"

sleep 2

# Start OIDC Service
echo "Starting OIDC Service (Port 8085)..."
java -jar "$OIDC_SERVICE_JAR" > /tmp/oidc-service.log 2>&1 &
OIDC_PID=$!
echo "✅ OIDC Service started (PID: $OIDC_PID)"

echo ""
echo "================================================"
echo "✅ All services started successfully!"
echo "================================================"
echo ""
echo "Service URLs:"
echo "  📡 API Gateway:     http://localhost:9000"
echo "  🔑 Identity:        http://localhost:8081"
echo "  🔓 OIDC:            http://localhost:8085"
echo ""
echo "Health Checks:"
echo "  curl http://localhost:9000/actuator/health"
echo "  curl http://localhost:8081/actuator/health"
echo "  curl http://localhost:8085/actuator/health"
echo ""
echo "Logs:"
echo "  tail -f /tmp/infra-server.log"
echo "  tail -f /tmp/identity-service.log"
echo "  tail -f /tmp/oidc-service.log"
echo ""
echo "To stop all services, run:"
echo "  pkill -f 'infra-server|identity-service|oidc-service'"
echo ""

# Keep script running
wait


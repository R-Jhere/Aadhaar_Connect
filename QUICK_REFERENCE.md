# Quick Reference - AadhaarConnect Backend

## 🏗️ Project Structure
```
4 Microservices + 1 Shared Library

common-lib/         → Shared DTO classes
infra-server/       → Infrastructure/Config server
identity-service/   → Aadhaar identity verification
oidc-service/       → OAuth2/OIDC provider
```

## 🔨 Build Commands

**Full build (all services):**
```bash
cd aadhaarConnect && ./mvnw clean install -DskipTests
```

**Single service:**
```bash
cd aadhaarConnect && ./mvnw -pl identity-service clean install
```

## ▶️ Run Services

**Identity Service** (Spring Boot)
```bash
cd aadhaarConnect && ./mvnw -pl identity-service spring-boot:run
# Runs on default Spring Boot port (usually 8080)
```

**OIDC Service** (Spring Boot)
```bash
cd aadhaarConnect && ./mvnw -pl oidc-service spring-boot:run
```

**Infra Server** (Spring Boot)
```bash
cd aadhaarConnect && ./mvnw -pl infra-server spring-boot:run
```

## 🐳 Docker Setup
```bash
cd aadhaarConnect && docker-compose up
```

## 🔧 IDE Setup

If Java files still don't load:
1. **File → Invalidate Caches / Restart**
2. **View → Tool Windows → Maven**
3. **Click refresh icon** in Maven panel
4. **Wait for indexing to complete**

## 📚 Documentation
- `ARCHITECTURE.md` - System design
- `Service.md` - Service descriptions
- `UI_DOCUMENTATION.md` - Frontend integration
- `aadhaarConnect-db-schema.sql` - Database schema

## 🔐 Git Operations

**Current branch:** AadhaarConnect-Backend
```bash
# Pull latest changes
git pull origin AadhaarConnect-Backend

# Push your changes
git push origin AadhaarConnect-Backend

# Create new branch
git checkout -b feature/your-feature
```

## 🧪 Testing
```bash
# Run all tests
cd aadhaarConnect && ./mvnw test

# Run specific service tests
cd aadhaarConnect && ./mvnw -pl identity-service test

# Skip tests (faster builds)
./mvnw clean install -DskipTests
```

## 🐛 Common Issues & Solutions

**Issue:** Java files not showing in IDE
- **Solution:** File → Invalidate Caches / Restart

**Issue:** Maven build fails
- **Solution:** Delete `aadhaarConnect/target` folder and rebuild

**Issue:** Dependencies not downloading
- **Solution:** Check internet connection, run: `./mvnw dependency:resolve`

**Issue:** Wrong Java version
- **Solution:** Ensure Java 17+ installed: `java -version`

## 📖 Key Technologies
- Java 17
- Spring Boot 3.2.4
- Spring Cloud 2023.0.1
- Maven 3.8.1+ (via mvnw)
- Redis (for session cache)
- Eureka (service discovery)

## 🔗 Services Interaction Flow
```
Frontend
  ↓
API Gateway / Load Balancer
  ↓
├→ Identity Service (Aadhaar verification)
├→ OIDC Service (OAuth2 / OpenID Connect)
├→ Infra Server (Configuration & Registry)
└→ Common Lib (Shared dependencies)
```

## 📝 Main Configuration Files
- `aadhaarConnect/pom.xml` - Parent project config
- `aadhaarConnect/docker-compose.yml` - Docker services
- `**/src/main/resources/application.yml` - Service configs

---
**Last Updated:** March 29, 2026
**Status:** ✅ All services building successfully
**Java Version:** 17
**Maven Version:** 3.8.1+ (via wrapper)


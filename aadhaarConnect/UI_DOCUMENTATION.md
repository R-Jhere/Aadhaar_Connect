# AadhaarConnect UI Progress Documentation

## Overview
AadhaarConnect is a React-based frontend application built with Vite and styled using Tailwind CSS. The primary UI objective is to provide a "Zero-Knowledge Identity" secure gateway where users can verify their identity using Aadhaar Virtual IDs (VID) without sharing their actual Aadhaar number. The styling heavily leverages modern design trends including glassmorphism, semantic color tokens (e.g., `surface-container`, `primary`, `on-surface-variant` indicating a structured, possibly Material Design 3 inspired, design system), bento grids, and abstract gradient backgrounds.

## Routing Structure
The application uses `react-router-dom` for navigation. The main configuration is housed in `src/App.jsx`, providing the following routes:

1. **`/` (Landing)**: The main marketing and introductory page.
2. **`/vid` (Identity Gateway)**: The first step of the authentication flow where users input their 16-digit Virtual ID.
3. **`/otp` (OTP Verification)**: The step following VID submission for second-factor verification.
4. **`/consent`**: UI for reviewing and providing data consent.
5. **`/success`**: A completion/success indicator page.
6. **`/dashboard`**: The authenticated user's central control center.
7. **`/app-detail`**: Drill-down view into specific app connections.
8. **`/security`**: User security configurations.
9. **`/audit`**: An "Audit Map" interface for tracking identity usage over time.
10. **`/developer`**: Dashboard or documentation for API integrators.

*Note: The `src/routes/AppRouter.jsx` file exists and contains a lazy-loaded implementation of the routing with a `PrivateRoute` structure, but it appears `src/App.jsx` is the currently active routing entry point according to `src/main.jsx`.*

## Key Implemented Pages (UI Breakdown)

### 1. Landing Page (`src/pages/Landing.jsx`)
- **Hero Section**: Features a bold value proposition ("Login with Aadhaar. Without sharing your Aadhaar") with gradient text and a dynamic "floating identity card" visual asset created using glassmorphism.
- **Trusted By Section**: Displays industry categories (FINTECH, GOV.SEC, HEALTH.ID) with matching iconography.
- **Bento Grid Features**: A modern 3-column bento grid detailing core features: "Zero-Retention Architecture", "Instant e-KYC", and a "REST API" tile showcasing a minimal code snippet. It also prominently incorporates compliance badges (CERT-IN, ISO 27001, SOC2, GDPR).

### 2. VID Authentication Page (`src/pages/Vid.jsx`)
- **Design Elements**: Implements abstract blurred background elements (`blur-[120px]`) and a central glassmorphism card for the input form.
- **Functionality**: A controlled input optimized for a 16-digit Virtual ID that auto-formats with spaces (e.g., `0000 0000 0000 0000`). It includes instant validation to ensure the 16-digit length requirement before enabling the user to proceed to the OTP step.
- **Components Used**: Incorporates `AuthStepper` to visually indicate the process step, and requested claims chips ("Name", "Age over 18", "State of residence") to provide clear transparency on what data is being requested from the user.

### 3. Dashboard (`src/pages/Dashboard.jsx`)
- **Layout**: Wrapped in a specialized `DashboardLayout` component for proper contextual navigation.
- **Alert Banner**: A highly visible warning banner displaying security alerts (e.g., unusual sign-in attempts) utilizing `error` semantic utility classes.
- **Stats Bento Grid**: Displays key metrics such as "Apps Connected" (12), "Active Consents" (08), and "Last Activity". It employs a `Skeleton` component to provide a polished loading state for the data.
- **Hero/Identity Map**: A visually rich section titled "Your Secure Digital Footprint" that integrates abstract visualizations and quick navigation buttons for accessing the "Audit Map" and "Settings".
- **Recent Activity Feed**: Lists recent authentications for integrated pseudo-applications like HDFC Bank (KYC), Zomato (Age Verification), and DigiLocker, visualizing their active connection status.
- **Biometric Vault**: A dedicated UI section to manage biometrics (Level 3 Verification), clearly indicating the lock status of the user's fingerprint/iris authentication features.

## Shared Component Library
Foundational UI components are built in the `src/components/` directory:
- **Navigation & Layout**: `TopNavBar.jsx`, `Footer.jsx`, `Sidebar.jsx`, `DashboardLayout.jsx`.
- **Authentication Elements**: `AuthStepper.jsx` (process progress indicator), `TrustBadges.jsx` (reassurance elements).
- **Utility Components**: `Skeleton.jsx` (for loading placeholders).
- **Iconography**: Extensive use of Google's `material-symbols-outlined` web font for consistent icon language across the app.

## Summary Status
The core structural UI, comprehensive routing layout, and critical user-facing pages are built out with a cohesive, modern design system. The components currently utilize robust styling but operate largely on local state and static mock data. The foundation is solidly prepared for integrating state management (Zustand) and hooking up API endpoints via Axios/React Query (both present in `package.json`).


chatgpt doc
📄 AadhaarConnect — System Design & Implementation Document
🧠 1. Problem Statement

India has 1.4B Aadhaar users, yet:

Every app builds its own KYC
Users repeatedly share sensitive data
Massive data silos + breach risks

👉 Current systems (like Digio):

Optimize KYC collection
Still store user identity ❌
💡 2. Our Solution: AadhaarConnect

AadhaarConnect = Privacy-first Identity Provider (OIDC)

A middleware between apps and UIDAI that verifies identity without exposing or storing personal data.

🔥 Core Principles
Zero PII storage
Data minimization
Consent-driven sharing
Standard OIDC (plug & play)
Pairwise identity (anti-tracking)
⚙️ 3. Technical Approach (5-Step Flow)
Auth Initiation
User → /authorize
VID / Rural OCR input
Aadhaar Verification
OTP via UIDAI
Generate session_id
Discard VID
Claim Processing
Decrypt e-KYC
Derive claims (age > 18)
Store in Redis (TTL 5 min)
Delete raw data
Consent + Token
User selects claims
Generate JWT (RS256)
Pairwise sub
Token Delivery
/token → RP
RP verifies JWT
Login success
🏗️ 4. System Architecture
Layers:
1. Client Layer
React frontend
Consent UI
2. API Gateway
Routing
Rate limiting
PKCE validation
3. Core Services (Microservices)
Service	Responsibility
Auth Service	UIDAI OTP + verification
Claims Service	e-KYC parsing + derivation
Consent Service	User approval
Token Service	JWT generation
OIDC Service	/authorize, /token, /userinfo
4. Data Layer
Storage	Purpose
Redis	Ephemeral claims (TTL 5 min)
PostgreSQL	Consent + audit + RP registry
5. External
UIDAI Sandbox
🔐 5. Security Architecture
PKCE enforced
RS256 JWT signing
Pairwise subject identifiers
No Aadhaar storage
Rate limiting (OTP)
TTL-based data destruction
🔄 6. Data Flow Summary
User → AadhaarConnect → UIDAI
        ↓
   e-KYC → derive → discard
        ↓
   JWT → Relying Party
⚡ 7. Key Differentiation
Digio	AadhaarConnect
Stores KYC	No storage
Full data sharing	Minimal claims
Custom APIs	OIDC standard
Identity duplication	Identity abstraction



![LOGO](images/logo.png)

 **Privacy-first identity layer for Aadhaar-based authentication**
>**Team AETHER**

---

## Overview

**AadhaarConnect** is a secure, privacy-preserving identity layer that connects applications with UIDAI using Virtual ID (VID). It enables safe login through **OAuth 2.0** and **OpenID Connect (OIDC)**, supports consent-based data sharing, and issues signed tokens for authentication — without storing any sensitive Aadhaar information.

---

## Problem Statement

| Problem | Impact |
|---------|--------|
| **Data Overreach** | Apps collect full KYC data even when only one attribute is needed |
| **No User Control** | Users can't view, control, or revoke their shared data |
| **Fragmented Integration** | No standard "Login with Aadhaar" — every app builds its own system |
| **Breach Risk** | Storing full KYC data significantly raises the risk of data leaks |

---

## Solution Scope

AadhaarConnect delivers an end-to-end privacy-preserving identity layer that:

- Acts as a trusted intermediary — verifies Aadhaar identity once and issues signed JWT tokens
- Shares only the minimum attributes the user explicitly consents to
- Gives users full visibility into which apps hold their data, with revocation controls
- Allows any application to integrate **"Login with Aadhaar"** via standard OIDC — without touching UIDAI directly
- Ensures **zero storage** of raw Aadhaar numbers, Virtual IDs, or e-KYC data at any layer
- Maintains a tamper-proof audit log using hashed identifiers — no PII stored

---

## Architecture

### Three-Layer Model

| Layer | Component | Responsibility |
|-------|-----------|----------------|
| **Layer 1** | Relying Parties (Apps) | Speak standard OIDC. Never touch UIDAI directly. |
| **Layer 2** | AadhaarConnect (IdP Core) | Handles verification, consent, claim derivation, and JWT issuance. |
| **Layer 3** | UIDAI Sandbox | Official Aadhaar authentication API. Only AadhaarConnect communicates here. |

![System Workflow](images/system_workflow.png)

### OAuth 2.0 & OIDC Model

AadhaarConnect is built on **OAuth 2.0 Authorization Code Flow with PKCE**, extended by **OpenID Connect (OIDC)** for identity.

- **OAuth 2.0** — Handles delegated authorization. The app never sees Aadhaar data; it only receives a signed token confirming what the user consented to share.
- **OIDC** — Adds an identity layer. The ID Token is a signed JWT proving who the user is, carrying only consented claims.
- **PKCE** — Prevents authorization code interception. The app generates a secret upfront and must prove ownership before tokens are issued.

![OAuth 2.0 Architecture](images/oauth2.0.png)

---

## User Roles

| Role | Key Permissions |
|------|----------------|
| **Citizen (End User)** | Enter VID, verify via OTP, approve/deny claims, view activity, revoke consent |
| **Developer / Relying Party** | Register app, request scopes, receive JWT tokens, call `/userinfo` |
| **Admin / System Operator** | Approve/reject RP registrations, view audit logs, manage configuration |

---

## UI/UX Screens

| Screen | Description |
|--------|-------------|
| **VID Entry** | User enters their 16-digit Virtual ID. VID is discarded from memory immediately after the UIDAI API call. |
| **OTP Verification** | User enters the 6-digit OTP from their Aadhaar-registered mobile. Three failed attempts triggers a 15-minute lockout. |
| **Consent Screen** | User sees exactly which claims the app requested. Each claim can be individually approved or denied. |
| **Activity Dashboard** | Lists all apps with active consent. User can revoke any app's access at any time. |
| **RP Developer Portal** | Developers register their app as a Relying Party and receive `client_id`, approved scopes, and redirect URIs. |

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, Tailwind CSS, Axios |
| **Backend** | Java 21, Spring Boot 3.x, Spring Authorization Server, Spring Security, Spring Data JPA |
| **Auth & Security** | OAuth 2.0 + OIDC, JWT RS256, PKCE, UIDAI Sandbox API |
| **Database** | PostgreSQL (Neon DB), Redis (Upstash — ephemeral TTL-based sessions) |

---

## System Interactions

![System Interactions](images/system_infrastructure.png)

---
## Team

## Team

| GitHub | Name | Responsibilities |
|--------|------|-----------------|
| <a href="https://github.com/rishita-pixie"><img src="images/rishi.png" width="40" height="40" style="border-radius:50%" alt="Rishita"></a> | **Rishita Nainwal** | Frontend, Documentation |
| <a href="https://github.com/karan9110"><img src="images/krn.jpeg" width="40" height="40" style="border-radius:50%" alt="Karan"></a> | **Karan Verma** | UI/UX, Documentation |
| <a href="https://github.com/R-Jhere"><img src="images/rj.png" width="40" height="40" style="border-radius:50%" alt="Rahul"></a> | **Rahul Joshi** | Frontend, Backend (OAuth 2.0) |
| <a href="https://github.com/PulkitGiddu"><img src="images/pul.jpeg" width="40" height="40" style="border-radius:50%" alt="Pulkit"></a> | **Pulkit Giddu** | Backend API, PostgreSQL Schema, Redis, Security |

---

## Resources

- 📄 **[Project Documentation](https://docs.google.com/document/d/1JyTlFx4TZ9Hr1HfrMEVuWRvZ4SfUiTUrTZordYm3eOI/edit?usp=sharing)**
- 🎥 **Demo Video** — *[Link coming soon]*

---

*Built with Caffeine*
>**Team AETHER** · Watch The Code 2026


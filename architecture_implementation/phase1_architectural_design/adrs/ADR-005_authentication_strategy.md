# ADR-005: Authentication Strategy - JWT with Refresh Tokens and OAuth 2.0

## Status: Accepted

## Context
We need to secure access to the platform APIs and interfaces while providing good user experience.

## Decision
### Primary Authentication
- JWT access tokens (15-minute expiry) for API authentication
- Refresh tokens (7-day expiry) stored HTTP-only, secure cookies
- Access tokens transmitted via Authorization header

### Social Login
- OAuth 2.0 integration with Google, Apple
- Email/password as fallback
- Account linking capabilities

### API Security
- HTTPS enforcement for all traffic
- Rate limiting per IP and user
- CORS policies restricted to trusted domains
- Security headers (Helmet.js equivalent)
- Input validation and sanitization

## Consequences
### Positive
- Industry-standard approach
- Good balance of security and usability
- Stateless verification reduces server load
- Refresh token rotation enhances security
- Familiar pattern for development team

### Negative
- Token storage complexity (especially refresh tokens)
- Need for secure token transmission and storage
- Revocation requires additional infrastructure
- Potential for token theft if not properly secured

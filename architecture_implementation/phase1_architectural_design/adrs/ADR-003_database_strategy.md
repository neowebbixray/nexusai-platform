# ADR-003: Database Strategy - Database per Service with Shared Infrastructure

## Status: Accepted

## Context
Following the modular monolith approach, we need to decide on database organization that supports service independence while managing operational complexity.

## Decision
Each service will own its data schema within a shared PostgreSQL instance, with the following guidelines:
- Each service gets a dedicated database schema
- Services access only their own schema through defined APIs
- Shared lookup data (countries, currencies, etc.) in a common schema
- Cross-service queries handled through service-to-service communication
- Event-driven architecture for eventual consistency needs

## Consequences
### Positive
- Clear data ownership boundaries
- Independent schema evolution per service
- Simplified backup and recovery per service scope
- Easier extraction to microservices later
- Reduced risk of accidental data coupling

### Negative
- Need for careful schema naming and organization
- Potential for cross-service queries through direct DB access (to be prevented via governance)
- Backup/restore complexity for point-in-time recovery across services

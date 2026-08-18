# ADR-004: Communication Patterns - Sync REST for Commands, Async Events for Notifications

## Status: Accepted

## Context
We need to define how services will communicate with each other for different types of interactions.

## Decision
### Synchronous Communication (REST/HTTP)
- Used for command/query interactions where immediate response is needed
- User-facing operations (create campaign, update profile)
- Service-to-service requests for immediate data
- Standardized error handling and status codes

### Asynchronous Communication (Event-Driven)
- Used for notifications and background processing
- Events published to RabbitMQ exchanges
- Services subscribe to relevant event types
- Enables loose coupling and better fault tolerance
- Supports eventual consistency patterns

## Consequences
### Positive
- Clear separation of concerns between sync and async
- Better user experience for immediate operations
- Improved system resilience through decoupling
- Easier to scale consumer services independently
- Clear audit trail through event sourcing potential

### Negative
- Increased complexity in tracking end-to-end flows
- Need for duplicate event handling protection (idempotency)
- Potential for event ordering issues
- Monitoring and debugging complexity for async flows

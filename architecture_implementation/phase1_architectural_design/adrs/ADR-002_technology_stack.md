# ADR-002: Technology Stack Selection

## Status: Accepted

## Context
We need to select technologies for backend, frontend, database, and infrastructure that align with team skills, ecosystem maturity, performance requirements, and timeline constraints.

## Decision
### Backend
- **Language**: TypeScript (Node.js)
- **Framework**: NestJS
- **Rationale**: 
  - Team has strong JavaScript/TypeScript experience
  - NestJS provides Angular-like structure and CLI
  - Excellent TypeScript support
  - Built-in support for microservices architecture
  - Rich ecosystem of plugins and modules

### Frontend
- **Language**: TypeScript
- **Framework**: React 18 with Vite
- **Rationale**:
  - Team experience with React
  - Excellent performance and developer experience
  - Vite provides fast hot module replacement
  - Large ecosystem and community support
  - Concurrent Mode and Suspense for future improvements

### Database
- **Primary**: PostgreSQL
- **Secondary**: MongoDB (for flexible content schema)
- **Analytics**: ClickHouse
- **Rationale**:
  - PostgreSQL: ACID compliance, rich feature set, excellent tooling
  - MongoDB: Flexible schema for varying content types
  - ClickHouse: Optimized for analytical queries on large datasets
  - All have managed cloud options reducing operational overhead

### Infrastructure
- **Platform**: AWS (with consideration for multi-cloud portability)
- **Compute**: Amazon ECS/Fargate for container orchestration
- **Rationale**:
  - Team familiarity with AWS
  - Managed services reduce operational burden
  - Good balance of control and managed services
  - Easy to start small and scale

## Consequences
### Positive
- Team can be productive quickly
- Strong ecosystem and community support
- Good performance characteristics
- Clear migration path to microservices
- Managed services reduce DevOps overhead

### Negative
- Vendor lock-in concerns with AWS services
- Learning curve for NestJS conventions
- Potential over-engineering for simple features

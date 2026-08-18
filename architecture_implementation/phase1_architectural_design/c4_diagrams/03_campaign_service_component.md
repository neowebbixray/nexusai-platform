# Component Diagram - Campaign Management Service

## C4 Model - Level 3: Component Diagram

**Container**: Campaign Management Service
**Technology**: Node.js, NestJS, TypeScript, PostgreSQL

## Components

### Campaign Controller
**Technology**: NestJS Controller, TypeScript
**Description**: REST API endpoints for campaign operations
**Responsibilities**:
- HTTP request handling and validation
- Request/response mapping
- Authentication and authorization delegation
- Input validation and sanitization
- Error handling and response formatting

### Campaign Service
**Technology**: NestJS Service, TypeScript
**Description**: Business logic for campaign management
**Responsibilities**:
- Campaign creation, update, deletion
- Campaign validation and business rules
- Coordination with other services
- Transaction management
- Performance optimization logic

### Audience Targeting Component
**Technology**: TypeScript class
**Description**: Handles audience segmentation and targeting logic
**Responsibilities**:
- Demographic targeting (age, gender, location)
- Interest-based targeting
- Behavioral targeting
- Custom audience management
- Lookalike audience generation
- Audience overlap analysis

### Budget Management Component
**Technology**: TypeScript class
**Description**: Manages campaign budget allocation and pacing
**Responsibilities**:
- Daily budget allocation
- Lifetime budget tracking
- Pacing algorithms (ASAP, even, accelerated)
- Budget reallocation based on performance
- Overspend prevention
- Currency conversion and management

### Performance Tracking Component
**Technology**: TypeScript class
**Description**: Tracks and calculates campaign performance metrics
**Responsibilities**:
- Metric collection from external APIs
- Calculation of standard metrics (CTR, CPC, CPM, ROAS)
- Custom metric definitions
- Data aggregation and summarization
- Anomaly detection
- Performance attribution

### Optimization Engine
**Technology**: TypeScript class
**Description**: Automated campaign optimization recommendations
**Responsibilities**:
- Bid adjustment recommendations
- Budget reallocation suggestions
- Audience refinement recommendations
- Creative performance analysis
- Schedule optimization
- Rule-based automation engine

### Validation Component
**Technology**: TypeScript class
**Description**: Validates campaign configurations and changes
**Responsibilities**:
- Platform-specific validation rules
- Policy compliance checking
- Budget validation
- Targeting validation
- Creative specification validation
- Error message generation

## Interfaces

### REST API Interface
**Protocol**: HTTP/JSON
**Endpoints**:
- POST /campaigns - Create new campaign
- GET /campaigns - List campaigns with filtering
- GET /campaigns/{id} - Get campaign details
- PUT /campaigns/{id} - Update campaign
- DELETE /campaigns/{id} - Archive campaign
- POST /campaigns/{id}/duplicate - Duplicate campaign
- GET /campaigns/{id}/performance - Get performance data
- POST /campaigns/{id}/optimize - Request optimization recommendations

### Database Interface
**Technology**: TypeORM, PostgreSQL
**Entities**:
- Campaign: Core campaign entity
- CampaignTargeting: Audience targeting configuration
- CampaignBudget: Budget allocation and pacing
- CampaignSchedule: Timing and delivery schedule
- CampaignCreative: Associated creative assets
- CampaignPerformance: Historical performance metrics
- CampaignOptimizationLog: Optimization actions taken

### External API Interfaces
**Platforms**: Meta Ads API, Twitter Ads API, LinkedIn Ads API, TikTok Ads API
**Responsibilities**:
- Authentication token management
- Rate limiting compliance
- Error handling and retry logic
- Data mapping between internal and platform formats
- Webhook processing for real-time updates

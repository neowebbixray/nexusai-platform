# Container Diagram - NexusAI Enterprise Digital Marketing Agency Platform

## C4 Model - Level 2: Container Diagram

**Platform**: NexusAI Enterprise Digital Marketing Agency Platform

## Containers

### Web Application (Single Page Application)
**Technology**: React 18, TypeScript, Vite
**Description**: Secondary dashboard interface for detailed analytics, workflow management, and configuration
**Responsibilities**:
- Display detailed campaign analytics and reports
- Provide workflow builder interface
- Enable agent configuration and management
- Support bulk operations and advanced filtering
- Responsive design for tablet and desktop views

### Telegram Bot Interface
**Technology**: Node.js, Telegraf.js, TypeScript
**Description**: Primary user interface via Telegram messaging app
**Responsibilities**:
- Quick commands for common operations
- Real-time notifications and alerts
- Simple content creation and scheduling
- Basic campaign management
- Interactive buttons and inline keyboards

### API Gateway
**Technology**: Node.js, Express.js, TypeScript
**Description**: Entry point for all client requests, handles routing, authentication, rate limiting
**Responsibilities**:
- Request routing to appropriate services
- Authentication and authorization validation
- Rate limiting and DDoS protection
- SSL termination
- Request/response logging and monitoring
- Circuit breaker pattern implementation

### Auth Service
**Technology**: Node.js, NestJS, TypeScript, PostgreSQL
**Description**: Handles user authentication, authorization, and session management
**Responsibilities**:
- User registration and login (email/password, OAuth)
- JWT token generation and validation
- Password hashing and security
- Role-based access control (RBAC)
- Session management and refresh tokens
- Multi-factor authentication (MFA)

### User Management Service
**Technology**: Node.js, NestJS, TypeScript, PostgreSQL
**Description**: Manages user profiles, agency settings, and team collaboration
**Responsibilities**:
- User profile management
- Agency and workspace administration
- Team member invitations and permissions
- Billing and subscription management
- Audit logging for user actions

### Campaign Management Service
**Technology**: Node.js, NestJS, TypeScript, PostgreSQL
**Description**: Core service for creating, managing, and optimizing marketing campaigns
**Responsibilities**:
- Campaign creation and configuration
- Audience targeting and segmentation
- Budget allocation and pacing
- Performance tracking and reporting
- A/B testing framework
- Automated optimization rules

### Content Management Service
**Technology**: Node.js, NestJS, TypeScript, PostgreSQL, MongoDB
**Description**: Handles content creation, storage, and AI-powered optimization
**Responsibilities**:
- Content creation and editing
- Media asset management
- AI-powered content suggestions and optimization
- Content approval workflows
- Template management
- Localization and translation

### Workflow Automation Service
**Technology**: Node.js, NestJS, TypeScript, PostgreSQL, Redis
**Description**: Visual workflow automation engine (similar to n8n/zapier)
**Responsibilities**:
- Visual workflow builder and execution
- Trigger-based automation
- Action execution (posting, emailing, etc.)
- Conditional logic and branching
- Error handling and retry mechanisms
- Scheduled workflow execution

### Analytics Service
**Technology**: Node.js, NestJS, TypeScript, PostgreSQL, ClickHouse
**Description**: Processes and stores marketing performance data
**Responsibilities**:
- Data ingestion from various sources
- Real-time and historical analytics
- Custom report generation
- Data aggregation and summarization
- Dashboard data preparation
- Export functionality (CSV, PDF)

### Notification Service
**Technology**: Node.js, NestJS, TypeScript, Redis, RabbitMQ
**Description**: Handles all outgoing notifications and communications
**Responsibilities**:
- Telegram notifications
- Email notifications
- In-app notifications
- Push notifications (future)
- Notification templating and personalization
- Delivery tracking and retry logic

### Integration Service
**Technology**: Node.js, NestJS, TypeScript
**Description**: Manages connections to external platforms and services
**Responsibilities**:
- Social media platform integrations (Meta, Twitter, LinkedIn, TikTok)
- Email service integrations (SendGrid, Mailgun, SES)
- Analytics platform integrations (Google Analytics, Meta Insights)
- CRM integrations (HubSpot, Salesforce)
- Payment gateway integrations (Stripe, PayPal)
- OAuth credential management
- API rate limiting and quota management

### AI Service
**Technology**: Python, FastAPI, TensorFlow/PyTorch
**Description**: Provides AI/ML capabilities for content generation and analysis
**Responsibilities**:
- Text generation (copywriting, captions, descriptions)
- Image generation and editing
- Video content analysis and suggestions
- Audience insights and predictions
- Sentiment analysis
- Trend detection and forecasting
- Model training and fine-tuning

## Data Stores

### Primary Database (PostgreSQL)
**Technology**: Amazon RDS PostgreSQL or self-managed
**Purpose**: Relational data for users, agencies, campaigns, workflows
**Characteristics**:
- ACID transactions
- Horizontal read scaling
- Automated backups
- Point-in-time recovery
- Encryption at rest and in transit

### Document Database (MongoDB)
**Technology**: MongoDB Atlas or self-managed
**Purpose**: Flexible schema for content, templates, media metadata
**Characteristics**:
- Horizontal scaling
- Flexible JSON-like documents
- Rich query capabilities
- Built-in replication
- Aggregation pipelines

### Data Warehouse (ClickHouse)
**Technology**: ClickHouse
**Purpose**: High-performance analytics on large datasets
**Characteristics**:
- Columnar storage
- Real-time ingestion
- Sub-second analytical queries
- Data compression
- Horizontal scaling

### Message Queue (RabbitMQ)
**Technology**: RabbitMQ
**Purpose**: Asynchronous communication between services
**Characteristics**:
- Reliable message delivery
- Multiple exchange types
- Persistence and durability
- Clustering and high availability
- Management UI

### In-Memory Cache (Redis)
**Technology**: Redis
**Purpose**: Caching, session storage, rate limiting
**Characteristics**:
- Sub-millisecond latency
- Persistence options
- Pub/sub messaging
- Atomic operations
- Clustering support

### Object Storage (AWS S3)
**Technology**: Amazon S3 or compatible
**Purpose**: Storage for media assets (images, videos, documents)
**Characteristics**:
- High durability and availability
- Scalable storage
- Lifecycle policies
- Versioning capabilities
- CDN integration

# System Context Diagram - NexusAI Enterprise Digital Marketing Agency Platform

## C4 Model - Level 1: System Context

**System**: NexusAI Platform
**Description**: Enterprise Digital Marketing Agency Platform that helps agencies manage client campaigns, automate workflows, and leverage AI for content creation and optimization.

## External Systems
- **Telegram**: Primary messaging interface for users
- **Web Browser**: Secondary dashboard interface
- **Social Media APIs**: Facebook, Instagram, Twitter, LinkedIn, TikTok
- **Email Services**: SMTP providers for email campaigns
- **Analytics Services**: Google Analytics, Meta Insights
- **Payment Gateways**: Stripe, PayPal for billing
- **File Storage**: AWS S3, Google Cloud Storage for media assets
- **Authentication Providers**: Google, Apple, Email/password
- **Third-party AI Services**: OpenAI, Anthropic for LLM capabilities

## Users
- **Agency Admin**: Manages agency settings, users, billing
- **Agency Manager**: Oversees client accounts, campaign performance
- **Content Creator**: Creates and manages content for clients
- **Campaign Specialist**: Sets up and optimizes advertising campaigns
- **Client**: Views reports and approves content (limited access)

## Relationships
- Agency Admin ↔ NexusAI Platform: Full access to all features
- Agency Manager ↔ NexusAI Platform: Client and campaign management
- Content Creator ↔ NexusAI Platform: Content creation workflow
- Campaign Specialist ↔ NexusAI Platform: Campaign setup and optimization
- Client ↔ NexusAI Platform: Read-only access to reports
- NexusAI Platform ↔ Social Media APIs: Campaign management, posting, analytics
- NexusAI Platform ↔ Email Services: Email campaign delivery
- NexusAI Platform ↔ Analytics Services: Performance data ingestion
- NexusAI Platform ↔ Payment Gateways: Subscription billing
- NexusAI Platform ↔ File Storage: Media asset storage and retrieval
- NexusAI Platform ↔ Authentication Providers: User authentication
- NexusAI Platform ↔ Third-party AI Services: Content generation, analysis

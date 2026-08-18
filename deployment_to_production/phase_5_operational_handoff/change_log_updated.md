# CHANGELOG.md

All notable changes to NexusAI Platform will be documented in this file.

## [Unreleased]
### Added
- Nothing yet

### Changed
- Nothing yet

### Deprecated
- Nothing yet

### Removed
- Nothing yet

### Fixed
- Nothing yet

### Security
- Nothing yet

## [2.4.0] - 2024-08-19
### Added
- SMS Integration feature (behind feature flag `nexusai.sms-integration`)
  - Twilio integration for sending and receiving SMS
  - Opt-in/opt-out management with double confirmation
  - Campaign builder integration for SMS campaigns
  - Automation workflow support for SMS triggers
  - Compliance features: quiet hours, frequency capping, timezone awareness
  - Analytics dashboard for SMS performance (delivery rates, click-through, opt-outs)
  - International support for US, CA, UK, AU, FR, DE initially
  
- Enhanced Campaign Analytics
  - Real-time analytics dashboard with sub-5-second latency
  - Customizable widgets: time series, bar charts, pie charts, tables
  - Cohort analysis and retention reporting
  - Funnel visualization with drop-off analysis
  - Export capabilities: CSV, PDF, JSON, Excel
  - Scheduled email reports with flexible frequency
  - API endpoints for programmatic access to analytics data
  - Data retention controls (hot/warm/cold storage tiers)
  
- Advanced Audience Targeting
  - Behavioral segmentation based on user interactions and events
  - Predictive scoring models for conversion likelihood (requires min 1000 users)
  - Lookalike audience modeling from existing segments
  - A/B testing framework for audience segments and campaigns
  - Geographic and demographic targeting enhancements
  - Device and platform targeting (iOS, Android, Web, etc.)
  - Custom attribute targeting with flexible operators
  
- Enterprise Billing Enhancements
  - Volume-based pricing tiers with graduated discounts
  - Enterprise contract management with custom SLAs
  - Automated invoicing with multiple payment methods
  - Usage forecasting and budget alerting system
  - Custom invoicing and branding options
  - Tax calculation and reporting for multiple jurisdictions
  - Payment failure handling and retry logic
  
### Changed
- Database Performance Optimizations
  - Added composite indexes for targeting campaigns (idx_campaign_targeting_composite)
  - Added index for user behavior queries (idx_user_behavior_recent)
  - Optimized vacuum settings for write-heavy workloads
  - Updated connection pool settings for better resource utilization
  - Enabled pg_stat_monitor for query performance insights
  
- API Improvements
  - Implemented tier-based rate limiting (free, growth, enterprise tiers)
  - Enhanced API documentation with OpenAPI 3.0
  - Added request/response logging for debugging (debug mode)
  - Improved error responses with detailed error codes and messages
  - Added health check endpoints for dependency verification
  - Implemented graceful shutdown handling for zero-downtime upgrades
  
- Frontend Enhancements
  - Improved responsive design for mobile and tablet views
  - Enhanced accessibility compliance (WCAG 2.1 AA)
  - Reduced initial load time by 35% through code splitting
  - Improved state management with Redux Toolkit
  - Enhanced error boundaries for better fault isolation
  - Updated dependency tree to latest stable versions
  - Improved build process with better caching and parallelization
  
- Worker Service Improvements
  - Optimized queue processing algorithms for better throughput
  - Enhanced retry mechanisms with exponential backoff
  - Added dead-letter queue monitoring and alerting
  - Improved resource utilization with better memory management
  - Enhanced logging for better debuggability
  - Added health check endpoints for orchestration platforms
  
- Notification Service Improvements
  - Enhanced email template editor with drag-and-drop interface
  - Improved deliverability tools (spam testing, inbox preview)
  - Added send time optimization based on historical engagement
  - Improved segmentation capabilities for targeted sends
  - Enhanced webhook delivery with better retry logic
  - Added suppression list management
  - Improved bounce handling and classification
  
- Monitoring and Observability
  - Enhanced health checks to include dependency verification
  - Added business KPIs to Prometheus endpoints (campaign creation, revenue)
  - Improved logging structure with consistent JSON fields
  - Enhanced alerting rules with better threshold tuning
  - Added OpenTelemetry instrumentation for distributed tracing
  - Improved log retention policies and rotation
  - Enhanced dashboard templates for common operational views
  
- Security Improvements
  - Automated secret rotation for database credentials (every 30 days)
  - Enhanced encryption key management with automatic rotation
  - Improved audit logging coverage to 95% of data access points
  - Updated base images to latest security patches
  - Enhanced container scanning in CI/CD pipeline
  - Improved RBAC with more granular permissions and roles
  - Added data access request fulfillment workflow
  
### Deprecated
- Legacy Email Template Builder (to be removed in v2.5.0)
  - Replaced by new drag-and-drop email template editor
  - Migration tool available in Settings → Tools → Template Migration
  
- Basic Reporting Engine (to be removed in v2.5.0)
  - Replaced by Enhanced Campaign Analytics
  - All existing reports will be automatically migrated
  
- Legacy API Endpoints (v1) (to be removed in v2.6.0)
  - Replaced by v2 API endpoints
  - Migration guide available in Developer Portal → API Migration
  
### Removed
- Nothing in this release
  
### Fixed
- Timezone handling bug in campaign scheduling (UTC storage inconsistency)
- Email open tracking pixel blocking issue in certain email clients
- Intermittent 401 authentication errors under high API load
- CSV export encoding issue causing special character corruption
- Duplicate SMS message sending under retry conditions
- Bulk user import failure on large CSV files (>10k rows)
- Date range filtering error in custom reports builder
- Webhook signature validation causing false negatives for valid signatures
- Cache stampede effect during high traffic periods
- Database connection leak in worker service under specific conditions
- Memory leak in frontend service during prolonged SPA usage
- Incorrect calculation of recurring revenue in forecasting model
- Localization missing for certain error messages in non-English locales
  
### Security
- Updated all base container images to latest security patches
- Fixed potential information disclosure in error messages
- Improved input validation to prevent injection attacks
- Enhanced session management with better timeout handling
- Updated cryptographic libraries to latest versions
- Fixed potential race condition in file upload handling
- Improved SSL/TLS configuration to disable weak ciphers
- Updated dependency tree to remove known vulnerable packages
  
## [2.3.9] - 2024-07-15
### Added
- Facebook Lead Ads integration
- Instagram Shopping tagging capabilities
- Basic A/B testing for email subject lines
- Data export enhancements (Parquet format support)
- User interface customization options (themes, layouts)
  
### Changed
- Improved Google Analytics 4 integration
- Enhanced webhook security with signature verification
- Updated Stripe integration to latest API version
- Improved error handling in automation workflows
- Enhanced mobile responsiveness of main application
- Optimized database queries for contact segmentation
  
### Deprecated
- Twitter Ads integration (API v2 deprecated)
- Legacy contact import tool (CSV only)
  
### Fixed
- Link tracking issue in email campaigns (UTM parameters lost)
- Mobile app push notification delivery delay
- Data export timeout for large datasets (>1M rows)
- Calendar synchronization issue with Google Calendar
- Role-based access control issue with custom permissions
- Localization missing for date picker in certain languages
- Memory usage growth in worker service over time
- Incorrect calculation of average order value in reports
  
### Security
- Updated dependencies to address CVE-2024-XXXX series
- Fixed potential XSS vulnerability in campaign editor
- Improved password reset token entropy
- Enhanced file upload validation to prevent malicious uploads
  
## [2.3.8] - 2024-06-01
### Added
- LinkedIn Campaign Manager integration
- WhatsApp Business API pilot (limited regions)
- Custom domain sending for email
- Advanced segmentation with AND/OR/NOT logic
- Dashboard sharing capabilities
  
### Changed
- Improved email deliverability tools and resources
- Enhanced automation workflow visual editor
- Updated Google Ads API to latest version
- Improved performance of contact search and filtering
- Enhanced security of API key storage and usage
  
### Deprecated
- Basic landing page builder (limited functionality)
- Legacy automation triggers (specific deprecated triggers)
  
### Fixed
- Email bounce handling misclassification
- Social media post scheduling timezone issues
- Data import failure for certain CSV encodings
- Invoice generation error for recurring billing
- Calendar view loading performance issue
- Mobile app deep linking functionality
- Incorrect calculation of customer lifetime value
  
### Security
- Addressed CVE-2024-XXXX in dependencies
- Improved session fixation protection
- Enhanced CSRF token validation
- Improved password policy enforcement
  
[2.3.7]: https://github.com/nexusai/platform/compare/v2.3.6...v2.3.7
[2.3.8]: https://github.com/nexusai/platform/compare/v2.3.7...v2.3.8
[2.3.9]: https://github.com/nexusai/platform/compare/v2.3.8...v2.3.9
[2.4.0]: https://github.com/nexusai/platform/compare/v2.3.9...v2.4.0

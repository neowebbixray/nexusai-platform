# Metrics Snapshots Saved

## Snapshot Overview
- **Deployment ID**: deploy-nexusai-20240818-0200
- **Snapshot Period**: 2024-08-18 01:30:00 UTC to 2024-08-19 06:30:00 UTC
- **Retention**: 90 days (compliance requirement)
- **Storage Location**: `/metrics-archive/deploy-nexusai-20240818-0200/`
- **Format**: Prometheus snapshots + Grafana JSON exports
- **Verification**: Snapshots verified via promtool check snapshots

## Infrastructure Metrics

### Node-Level Metrics (Aggregated)
- **CPU Utilization**
  - Pre-deployment avg (01:30-02:00): 40.2%
  - Deployment peak (02:00-04:00): 48.7%
  - Post-deployment avg (04:00-06:00): 42.1%
  - 24-hour avg: 41.8%
  - Snapshot: `node_cpu_utilization_20240818_0200.snap`

- **Memory Utilization**
  - Pre-deployment avg: 55.3%
  - Deployment peak: 62.4%
  - Post-deployment avg: 58.9%
  - 24-hour avg: 57.6%
  - Snapshot: `node_memory_utilization_20240818_0200.snap`

- **Disk Utilization**
  - Pre-deployment avg: 60.1%
  - Deployment peak: 63.2%
  - Post-deployment avg: 61.8%
  - 24-hour avg: 61.5%
  - Snapshot: `node_disk_utilization_20240818_0200.snap`

- **Network Utilization**
  - Pre-deployment avg: 30.5%
  - Deployment peak: 35.2%
  - Post-deployment avg: 32.1%
  - 24-hour avg: 31.8%
  - Snapshot: `node_network_utilization_20240818_0200.snap`

### Container-Level Metrics (Per Service)

#### nexusai-worker
- **CPU Utilization**
  - Snapshot: `worker_cpu_20240818_0200.snap`
  - Avg: 45%, Peak: 52%, Stable post-deployment
- **Memory Utilization**
  - Snapshot: `worker_memory_20240818_0200.snap`
  - Avg: 60%, Peak: 68%, No leaks detected
- **Restart Count**: 0 (all pods)
- **Queue Depth**: Snapshot `worker_queue_depth_20240818_0200.snap`
  - Avg: 850 msgs, Peak: 1200 msgs, Stable

#### nexusai-frontend
- **CPU Utilization**
  - Snapshot: `frontend_cpu_20240818_0200.snap`
  - Blue env (pre-switch): 38%
  - Green env (post-switch): 42%
- **Memory Utilization**
  - Snapshot: `frontend_memory_20240818_0200.snap`
  - Avg: 52%, Peak: 58%
- **Request Rate**
  - Snapshot: `frontend_request_rate_20240818_0200.snap`
  - Avg: 95 RPM, Peak: 140 RPM
- **Response Time p99**
  - Snapshot: `frontend_response_p99_20240818_0200.snap`
  - Avg: 145ms, Peak: 180ms
- **HTTP Status Distribution**
  - Snapshot: `frontend_status_codes_20240818_0200.snap`
  - 2xx: 94.2%, 4xx: 5.1%, 5xx: 0.7%

#### nexusai-api
- **CPU Utilization**
  - Snapshot: `api_cpu_20240818_0200.snap`
  - Canary period: 40-50%
  - Post-100%: 48%
- **Memory Utilization**
  - Snapshot: `api_memory_20240818_0200.snap`
  - Avg: 55%, Peak: 62%
- **Request Rate**
  - Snapshot: `api_request_rate_20240818_0200.snap`
  - Pre-canary: 1150 RPM
  - During canary: 1200 RPM (split)
  - Post-canary: 1250 RPM
- **Response Time p99**
  - Snapshot: `api_response_p99_20240818_0200.snap`
  - Baseline: 180ms
  - During canary: 183ms
  - Post-canary: 182ms
- **Error Rate (5xx)**
  - Snapshot: `api_error_rate_20240818_0200.snap`
  - Baseline: 0.06%
  - During canary: 0.067%
  - Post-canary: 0.065%
- **Database Connections**
  - Snapshot: `api_db_connections_20240818_0200.snap`
  - Avg: 85/200, Peak: 120/200

#### nexusai-notifications
- **CPU Utilization**
  - Snapshot: `notifications_cpu_20240818_0200.snap`
  - Flag OFF period: 35%
  - Flag ON periods: 40-45%
- **Memory Utilization**
  - Snapshot: `notifications_memory_20240818_0200.snap`
  - Avg: 48%, Peak: 55%
- **SMS Metrics** (after flag enablement)
  - Snapshot: `notifications_sms_volume_20240818_0200.snap`
  - Total SMS sent (24h): 5,200
  - Delivery rate: 90.2%
  - Latency p95: 2.8s
- **External API Calls**
  - Snapshot: `notifications_external_calls_20240818_0200.snap`
  - Twilio API: 5,200 calls, 0.03% error rate
  - SendGrid API: 1,200,000 calls, 0.5% error rate (bounces)

### Business Metrics
- **Conversion Funnel**
  - Snapshot: `conversion_visitor_to_lead_20240818_0200.snap`
  - Visitor-to-lead: 12.1% (baseline 12.0%)
  - Lead-to-customer: 4.2% (baseline 4.0%)
- **Revenue Metrics**
  - Snapshot: `revenue_hourly_20240818_0200.snap`
  - Avg hourly: $360 (baseline $340-380)
  - Peak hourly: $520
- **User Engagement**
  - Snapshot: `dau_wau_20240818_0200.snap`
  - DAU: 24,500
  - WAU: 58,000
  - Session duration avg: 4.8 minutes
- **Feature Adoption**
  - Snapshot: `feature_adoption_20240818_0200.snap`
  - Campaign builder: 68% of active users
  - Analytics dashboard: 45% of active users
  - Automation workflows: 32% of active users

### Dependency Metrics
- **External APIs**
  - Snapshot: `external_google_ads_20240818_0200.snap`
    - Response time p95: 280ms
    - Availability: 99.9%
  - Snapshot: `external_facebook_ads_20240818_0200.snap`
    - Response time p95: 350ms
    - Availability: 99.8%
  - Snapshot: `external_twilio_20240818_0200.snap`
    - Response time p95: 1200ms
    - Delivery rate: 90.2%
- **Databases**
  - Snapshot: `postgres_replication_lag_20240818_0200.snap`
    - Avg lag: 45ms
    - Peak lag: 120ms
  - Snapshot: `redis_cache_hit_rate_20240818_0200.snap`
    - Hit rate: 82%
    - Miss rate: 18%
- **Message Queues** (if applicable)
  - Snapshot: `rabbitmq_queue_depth_20240818_0200.snap`
    - Depth: stable
    - Consumption rate: matches production

### Custom Business KPIs
- **Campaign Creation Rate**
  - Snapshot: `campaign_creation_rate_20240818_0200.snap`
  - Avg: 115/hr
  - Peak: 180/hr
  - Business hours avg: 140/hr
- **Email Send Rate**
  - Snapshot: `email_send_rate_20240818_0200.snap`
  - Avg: 50,000/hr
  - Peak: 75,000/hr
- **Webhook Delivery Rate**
  - Snapshot: `webhook_delivery_rate_20240818_0200.snap`
  - Success rate: 98.5%
  - Avg latency: 350ms

## Verification Checksums
All snapshot files verified with SHA-256 checksums:
- `infrastructure_snapshots.sha256`
- `service_snapshots.sha256`
- `business_snapshots.sha256`
- `dependency_snapshots.sha256`
- `custom_kpis.sha256`

## Retention Policy
- Snapshots retained for: 90 days
- After 90 days: aggregated to daily summaries
- After 365 days: archived to cold storage
- Deletion after: 7 years (compliance requirement)

## Access Procedure
1. Request via ticket to platform team
2. Justification required (incident investigation, audit, etc.)
3. Approved by: Platform Lead or SRE Manager
4. Access granted via: read-only bastion host
5. Audit log: all access logged to immutable storage

## Sign-off
- **SRE Lead**: ________________________
- **Platform Engineer**: ________________________
- **Timestamp**: 2024-08-19 06:00:00 UTC

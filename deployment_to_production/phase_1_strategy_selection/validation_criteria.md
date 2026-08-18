# Validation Criteria for NexusAI Platform Deployment

## Immediate Validation (0-30 minutes post-deployment)
### Infrastructure
- [ ] All pods running and ready (kubectl get pods)
- [ ] Node resource utilization normal (<70% CPU, <80% memory)
- [ ] Load balancer health checks 100% passing
- [ ] DNS resolution working for all services

### API Service
- [ ] Health endpoint returns 200 OK
- [ ] Error rate (5xx) < 0.1% increase from baseline
- [ ] Latency p99 < 200ms (baseline 150ms)
- [ ] Database connection pool healthy

### Frontend Service
- [ ] Health endpoint returns 200 OK
- [ ] Static assets serving correctly (cache headers)
- [ ] No 404/500 errors in access logs
- [ ] SSL certificates valid

### Worker Service
- [ ] Health endpoint returns 200 OK
- [ ] Queue depth stable (not growing uncontrollably)
- [ ] Processing rate matches baseline
- [ ] No dead-letter queue accumulation

### Notification Service
- [ ] Health endpoint returns 200 OK
- [ ] Feature flag state consistent across instances
- [ ] External API (SMS provider) connectivity OK
- [ ] No failed webhook deliveries

## Extended Validation (30 minutes - 4 hours)
### Performance
- [ ] Sustained SLI compliance (latency, error rate, throughput)
- [ ] Memory leaks: heap growth < 5% over hour
- [ ] Connection leaks: open connections stable
- [ ] Cache hit rates normal (>80%)
- [ ] Database query performance normal (slow queries < 0.1%)

### Dependencies
- [ ] External APIs (ad platforms, analytics) response times normal
- [ ] Third-party services (email, SMS) delivery rates normal
- [ ] Backup systems functioning
- [ ] Monitoring and alerting systems operational

### Business Metrics
- [ ] Campaign creation rate normal
- [ ] User login/session duration normal
- [ ] API throughput matches expected load
- [ ] No spike in error-related support tickets

## Business Validation (4-24 hours)
### Conversion Funnels
- [ ] Visitor-to-lead conversion rate within 5% of baseline
- [ ] Lead-to-customer conversion rate stable
- [ ] Revenue per user normal
- [ ] Marketing campaign ROI metrics normal

### Engagement
- [ ] Daily active users within expected range
- [ ] Feature adoption rates normal
- [ ] User session length normal
- [ ] Churn indicators stable

### Support & Feedback
- [ ] Support ticket volume normal (<10% increase)
- [ ] Critical severity tickets: zero
- [ ] NPS/feedback collection active and trending normal
- [ ] Social media sentiment normal

## Alerting Thresholds (During Validation)
- Warning: Error rate > 0.1% increase, Latency p99 > 25% increase
- Critical: Error rate > 0.5% increase, Latency p99 > 50% increase, Business KPI drop > 10%
- Page: Any critical alert, or 3+ warning alerts in 5 minutes

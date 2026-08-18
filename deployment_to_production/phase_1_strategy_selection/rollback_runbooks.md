# Rollback Runbooks for NexusAI Platform

## General Principles
- Rollback decisions must be made within 30 minutes of detecting an issue.
- All rollback procedures are tested and documented.
- Communication during rollback follows the incident response plan.

## Service-Specific Rollback Procedures

### API Service (Canary)
1. Detect anomaly (error rate > threshold or latency spike)
2. Immediately set canary percentage to 0% (traffic router)
3. Confirm traffic shift via monitoring
4. Monitor for recovery (error rate returns to baseline)
5. Investigate root cause before considering redeploy
6. If stable for 15 minutes, proceed with investigation

### Frontend Service (Blue-Green)
1. Detect issue post-switch (UI errors, data inconsistency)
2. Initiate immediate Load Balancer failover to Blue environment
3. Confirm traffic is back on Blue via monitoring
4. Monitor Green environment for 5 minutes to ensure no stray traffic
5. Investigate issue in Green environment (logs, metrics)
6. Do not delete Blue environment until root cause understood

### Worker Service (Rolling)
1. Detect issue (worker failures, queue backlog)
2. Pause rolling update (if in progress)
3. For already updated pods: drain and terminate, restart previous version
4. For not-yet-updated pods: continue with previous version
5. Confirm all workers running previous version
6. Monitor queue processing returns to normal

### Notification Service (Feature Flag)
1. Detect issue (SMS failures, opt-out spikes)
2. Immediately disable feature flag for all users (set to OFF)
3. Confirm flag state via monitoring
4. Monitor for recovery
5. Investigate with flag OFF

## Communication During Rollback
- **Primary Channel**: #deployment-warroom Slack channel
- **Stakeholder Notification**: Release Manager sends update to stakeholders
- **Customer Impact**: If customer-facing, status page updated per communication plan
- **Post-Rollback**: Incident log updated, blameless postmortem scheduled

## Testing Verification
- All rollback procedures tested in staging environment on [date]
- Test results: [link to test results]

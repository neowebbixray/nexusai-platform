# Database Migration Plan

## Migration Overview
- **Database**: PostgreSQL 15.4 (Primary)
- **Migration Tool**: Flyway v9.16.0
- **Migration Baseline**: V1__initial_schema.sql
- **Target Version**: V20240818_01__nexusai_v2_features.sql
- **Total Migration Scripts**: 12
- **Estimated Downtime**: 0 minutes (online migrations)
- **Rollback Strategy**: Point-in-time recovery + reverse migrations

## Pre-Migration Checks
- [ ] Database backup verified (pg_basebackup from 02:00 UTC)
- [ ] WAL archiving enabled and verified
- [ ] Replication lag monitored (< 50ms across all replicas)
- [ ] Connection count < 50% of max_connections
- [ ] Long-running queries checked (none > 5min)
- [ ] Lock monitoring enabled (pg_locks)
- [ ] Disk space available (> 50% free on PGDATA)
- [ ] Memory available (> 30% free)
- [ ] Extension compatibility verified
- [ ] Application compatibility matrix reviewed

## Migration Scripts (in order)

### V20240818_01__add_campaign_analytics_tables.sql
- **Description**: Add tables for real-time campaign analytics
- **Type**: ADDITIVE (new tables only)
- **Estimated Time**: 2 minutes
- **Lock Risk**: NONE (CREATE TABLE)
- **Validation**: 
  - [ ] Tables created: campaign_metrics, hourly_aggregates
  - [ ] Indexes created as specified
  - [ ] Default partitions created
  - [ ] Permissions granted to nexusai_user

### V20240818_02__add_sms_opt_in_consent.sql
- **Description**: Add consent tracking for SMS communications
- **Type**: ADDITIVE (new columns + tables)
- **Estimated Time**: 3 minutes
- **Lock Risk**: LOW (ADD COLUMN with DEFAULT)
- **Validation**:
  - [ ] Column added: users.sms_opt_in (BOOLEAN DEFAULT FALSE)
  - [ ] Column added: users.sms_opt_in_timestamp (TIMESTAMP)
  - [ ] Table created: sms_consent_log
  - [ ] Index on users.sms_opt_in for fast lookups

### V20240818_03__extend_webhook_payload_limits.sql
- **Description**: Increase webhook payload size limits
- **Type**: ADDITIVE (column alteration)
- **Estimated Time**: 1 minute
- **Lock Risk**: MEDIUM (ALTER COLUMN TYPE on large table)
- **Mitigation**: 
  - [ ] Using pg_repack strategy to minimize locks
  - [ ] Scheduled during low-traffic window
  - [ ] Validation: webhook_events.payload column type changed to JSONB

### V20240818_04__add_ai_model_usage_tracking.sql
- **Description**: Track AI model usage for cost attribution
- **Type**: ADDITIVE (new tables + indexes)
- **Estimated Time**: 4 minutes
- **Lock Risk**: NONE
- **Validation**:
  - [ ] Tables created: ai_model_usage, model_cost_rates
  - [ ] Indexes on (model_name, timestamp) and (user_id, timestamp)
  - [ ] Partitioning by month configured
  - [ ] Retention policy: 24 months hot, then archive

### V20240818_05__optimize_campaign_targeting_indexes.sql
- **Description**: Add composite indexes for targeting queries
- **Type**: PERFORMANCE (index addition)
- **Estimated Time**: 5 minutes
- **Lock Risk**: LOW (CONCURRENTLY where supported)
- **Validation**:
  - [ ] Index created: idx_campaign_targeting_composite
  - [ ] Index created: idx_user_behavior_recent
  - [ ] EXPLAIN ANALYZE shows improved query plans
  - [ ] No impact on write performance verified

### V20240818_06__add_gdpr_deletion_audit.sql
- **Description**: Audit trail for GDPR deletion requests
- **Type**: ADDITIVE (new table + triggers)
- **Estimated Time**: 2 minutes
- **Lock Risk**: LOW
- **Validation**:
  - [ ] Table created: gdpr_deletion_log
  - [ ] Triggers created on users, contacts, campaigns tables
  - [ ] Function gdpr_log_deletion() tested
  - [ ] Retention: 7 years as per policy

### V20240818_07__extend_api_rate_limits.sql
- **Description**: Add tier-based rate limiting
- **Type**: ADDITIVE (new columns + tables)
- **Estimated Time**: 3 minutes
- **Lock Risk**: LOW
- **Validation**:
  - [ ] Column added: api_keys.rate_limit_tier (VARCHAR)
  - [ ] Table created: rate_limit_buckets
  - [ ] Function get_rate_limit() tested
  - [ ] Cache warming procedure verified

### V20240818_08__add_marketing_attribution_model.sql
- **Description**: Store multi-touch attribution models
- **Type**: ADDITIVE (new tables + indexes)
- **Estimated Time**: 4 minutes
- **Lock Risk**: NONE
- **Validation**:
  - [ ] Tables created: attribution_models, model_weights
  - [ ] Table created: touchpoint_events
  - [ ] Indexes for fast lookups by campaign and date range
  - [ ] Aggregation views created for reporting

### V20240818_09__fix_timezone_handling_bug.sql
- **Description**: Fix timezone storage inconsistency
- **Type**: CORRECTIVE (data migration + schema)
- **Estimated Time**: 8 minutes
- **Lock Risk**: MEDIUM (UPDATE on large tables)
- **Mitigation**:
  - [ ] Batched updates with commit every 1000 rows
  - [ ] Progress monitoring enabled
  - [ ] Validation: 
    - [ ] All timestamp columns now store UTC
    - [ ] Application timezone conversion verified
    - [ ] Data integrity checksums passed

### V20240818_10__add_ab_testing_framework.sql
- **Description**: Infrastructure for A/B testing experiments
- **Type**: ADDITIVE (new tables + enums)
- **Estimated Time**: 3 minutes
- **Lock Risk**: LOW
- **Validation**:
  - [ ] Tables created: ab_experiments, experiment_variants
  - [ ] Table created: experiment_assignments
  - [ ] Enum created: experiment_status
  - [ ] Function get_variation(user_id, experiment_id) tested

### V20240818_11__extend_billing_for_enterprise.sql
- **Description**: Add enterprise billing features
- **Type**: ADDITIVE (new columns + tables)
- **Estimated Time**: 2 minutes
- **Lock Risk**: LOW
- **Validation**:
  - [ ] Column added: organizations.enterprise_grade (BOOLEAN)
  - [ ] Table created: enterprise_contracts
  - [ ] Table created: volume_discounts
  - [ ] Index on organizations.enterprise_grade

### V20240818_12__cleanup_deprecated_features.sql
- **Description**: Remove deprecated columns and tables
- **Type**: SUBTRACTIVE (after deprecation period)
- **Estimated Time**: 5 minutes
- **Lock Risk**: MEDIUM (DROP operations)
- **Precondition**: 
  - [ ] Feature flags for deprecated features OFF for 2 weeks
  - [ ] Monitoring shows zero usage
  - [ ] Validation:
    - [ ] Columns dropped: legacy_feature_x, old_notification_pref
    - [ ] Tables dropped: deprecated_table_a, old_cache_table
    - [ ] Dependencies checked and updated
    - [ ] Storage reclaimed verified

## Migration Execution Plan

### Phase 1: Preparation (T-60 minutes)
- [ ] Announce maintenance window (if any required)
- [ ] Freeze schema changes (code lock)
- [ ] Verify backup integrity
- [ ] Enable enhanced monitoring
- [ ] Pre-warm connection pools

### Phase 2: Execution (T-30 minutes to T+0)
- [ ] Set application to read-only mode (if required for any migration)
- [ ] Run Flyway migrate with output to log file
- [ ] Monitor migration progress via Flyway schema history table
- [ ] Validate each migration step immediately after execution
- [ ] If any migration fails: automatic rollback to previous version

### Phase 3: Validation (T+0 to T+30 minutes)
- [ ] Verify application can connect and read/write
- [ ] Run smoke test suite against migrated database
- [ ] Validate data integrity via checksums
- [ ] Check replication lag on all replicas
- [ ] Monitor for abnormal error patterns
- [ ] Performance baseline established

### Phase 4: Post-Migration (T+30 minutes onward)
- [ ] Return application to full read/write mode
- [ ] Gradually increase traffic (if was throttled)
- [ ] Continue enhanced monitoring for 2 hours
- [ ] Clean up migration logs (retain for 30 days)
- [ ] Update runbooks if any lessons learned

## Rollback Procedures

### Immediate Rollback (During Migration)
1. Flyway automatically rolls back failed migration (if supported)
2. If manual intervention needed:
   - Stop migration process
   - Assess point of failure
   - Determine if PITR or reverse migration appropriate
   - Execute rollback procedure
   - Notify team immediately

### Point-in-Time Recovery (PITR)
- [ ] WAL archiving configured and tested
- [ ] Base backup available from [timestamp]
- [ ] Recovery target time: [failure_timestamp - 5 minutes]
- [ ] Recovery procedure documented and tested
- [ ] Estimated recovery time: < 15 minutes
- [ ] Validation: application connectivity and data consistency

### Reverse Migration
- [ ] Reverse migration scripts prepared for each version
- [ ] Tested in staging environment
- [ ] Validated that they restore exact previous state
- [ ] Stored securely with access controls
- [ ] Procedure: flyway undo (if using Flyway Teams/Enterprise) or manual execution

## Post-Migration Verification Checklist
- [ ] Flyway schema history table shows all migrations applied
- [ ] No failed migrations in history
- [ ] Database user permissions verified
- [ ] Application connection pool healthy
- [ ] No replication lag increase
- [ ] Query performance baseline established
- [ ] Backup taken immediately after migration
- [ ] Monitoring alerts configured for migration-specific metrics

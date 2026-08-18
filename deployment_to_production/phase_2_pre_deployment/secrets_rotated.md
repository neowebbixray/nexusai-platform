# Secrets Rotation Plan

## Rotation Scope
- [ ] Database credentials (primary and replicas)
- [ ] API keys (third-party services: Google, Facebook, Twitter, LinkedIn)
- [ ] Payment gateway credentials (Stripe, PayPal)
- [ ] Email service credentials (SendGrid, SES)
- [ ] SMS service credentials (Twilio, Nexmo)
- [ ] Encryption keys (application-level encryption)
- [ ] JWT signing keys
- [ ] TLS certificates (ingress, internal service-to-service)
- [ ] SSH keys (for server access, if any)
- [ ] Vault root token and unseal keys (rotated quarterly, verified)
- [ ] Kubernetes service account tokens (if long-lived)
- [ ] CI/CD pipeline credentials
- [ ] Monitoring and logging service credentials
- [ ] Backup encryption keys
- [ ] External DNS provider credentials
- [ ] Cloud provider access keys (AWS, GCP, Azure)
- [ ] Container registry credentials
- [ ] LDAP/Active Directory service account passwords
- [ ] LDAP bind passwords for integrations
- [ ] OAuth client secrets (for third-party integrations)
- [ ] Webhook signing secrets (for outgoing webhooks)
- [ ] Feature flag service credentials
- [ ] Log aggregation service credentials
- [ ] Tracing service credentials
- [ ] Message queue credentials (if applicable)
- [ ] Search engine credentials (Elasticsearch, if self-managed)
- [ ] Certificate Authority credentials (if private CA used)

## Rotation Schedule
- **Frequency**: 
  - High-risk (database, payment, cloud provider): Every 30 days
  - Medium-risk (API keys, monitoring): Every 60 days
  - Low-risk (internal, infrequently used): Every 90 days
- **Next Rotation Due**: [Date calculated from last rotation]
- **Last Completed**: [Date from Vault audit log]
- **Rotation Window**: Scheduled for low-traffic period (02:00-04:00 UTC)
- **Emergency Rotation**: Possible within 15 minutes if compromise suspected

## Rotation Procedure

### Phase 1: Preparation
- [ ] Inventory all secrets requiring rotation (from Vault metadata)
- [ ] Identify dependent systems and applications
- [ ] Prepare automation scripts (Ansible/Vault agent)
- [ ] Notify stakeholders of upcoming rotation
- [ ] Prepare rollback procedure (keep previous version valid for 24h)
- [ ] Test rotation procedure in staging environment
- [ ] Verify monitoring will not be disrupted
- [ ] Ensure backup of current secrets taken (encrypted)

### Phase 2: Execution
#### For Each Secret Type:
1. **Generate new secret** (cryptographically random, appropriate length)
2. **Store new secret in Vault** with same path, different version
3. **Update application configuration** to use new secret (via agent reload or restart)
4. **Verify application functionality** with new secret
5. **Monitor for authentication failures** (should be zero)
6. **After stability period (15 min)**: revoke/disable old secret
7. **Verify old secret no longer works** (should fail auth)
8. **Archive old secret** according to retention policy
9. **Document rotation** in audit log with operator and timestamp

### Specific Procedures:
#### Database Credentials
- [ ] Create new role/user in PostgreSQL
- [ ] Grant identical permissions to old role
- [ ] Update application connection strings via Vault agent
- [ ] Verify connection pooling works with new credentials
- [ ] Wait 15 minutes for connection recycle
- [ ] Revoke old role (retain for 24h as backup)
- [ ] Test application with old role revoked

#### API Keys (Third-Party)
- [ ] Generate new key in provider dashboard
- [ ] Store new key in Vault
- [ ] Update application via config reload
- [ ] Verify API calls succeed with new key
- [ ] Monitor for rate limit or auth errors
- [ ] After 30 minutes: delete old key from provider
- [ ] Verify old key no longer works

#### TLS Certificates
- [ ] Generate new CSR with same SANs
- [ ] Submit to CA (or use cert-manager for Let's Encrypt)
- [ ] Store new cert/key in Vault
- [ ] Update ingress/service mesh configuration
- [ ] Reload nginx or sidecar proxies
- [ ] Verify certificate served correctly (SSL Labs test)
- [ ] Wait for TTL expiration of old cert caches
- [ ] Archive old cert/key

#### Encryption Keys (Application)
- [ ] Generate new key (AES-256-GCM)
- [ ] Store in Vault with versioning
- [ ] Update application key rotation configuration
- [ ] Verify encryption/decryption works with new key
- [ ] Re-encrypt data encrypted with old key (background process)
- [ ] After completion: disable old key for encryption (keep for decryption)
- [ ] Monitor decryption success rate

#### JWT Signing Keys
- [ ] Generate new RSA/ECDSA key pair
- [ ] Store new public/private key in Vault
- [ ] Update JWT middleware configuration
- [ ] Issue new tokens with new key
- [ ] Accept tokens signed with both keys during transition
- [ ] After existing tokens expire: stop accepting old key
- [ ] Monitor token validation logs

### Phase 3: Validation
- [ ] Vault audit log shows all rotation accesses
- [ ] Application logs show no authentication failures
- [ ] Monitoring dashboards show normal operation
- [ ] Security scanning shows no exposed secrets
- [ ] Dependency check: all services restarted/reloaded
- [ ] Rollback procedure verified (can restore old secret if needed)
- [ ] Emergency contact notified of completion
- [ ] Rotation certificate issued for compliance

## Automation
- [ ] Vault agent auto-auth configured for all services
- [ ] Ansible playbooks for service-specific rotation triggers
- [ ] Kubernetes operators configured for secret updates
- [ ] Secret rotation Lambda functions (for cloud provider secrets)
- [ ] Webhook notifications on rotation completion
- [ ] Slack alerts for rotation failures
- [ ] Jira ticket created for each rotation cycle
- [ ] Confluence page updated with rotation history

## Emergency Procedures
### Compromise Suspected
1. Immediate notification to security team and CISO
2. Emergency rotation initiated for affected secret types
3. Access logs reviewed for unauthorized access
4. Affected systems isolated if necessary
5. Forensic preservation initiated
6. Customer notification prepared if PII potentially exposed
7. Regulatory notification prepared if required
8. Post-incident review scheduled within 24 hours

### Rotation Failure
1. Automatic alert triggered (Vault audit + application auth failures)
2. War room notified immediately
3. Last known good secret reapplied
4. Service restarted if necessary
5. Root cause investigation initiated
6. Second rotation attempt after fix
7. Escalation to Vault team if persistent
8. Manual rotation procedure documented and available

## Compliance & Auditing
- [ ] All rotations logged to immutable audit trail
- [ ] Access to secrets logged with user/service and timestamp
- [ ] Rotation history retained for 7 years (or as per policy)
- [ ] Regular audits of rotation compliance
- [ ] Integration with SIEM for anomaly detection
- [ ] Regular penetration testing includes secret handling
- [ ] Red team exercises include secret theft scenarios
- [ ] Compliance reports generated quarterly
- [ ] Evidence package available for auditors (SOC 2, ISO 27001, GDPR)

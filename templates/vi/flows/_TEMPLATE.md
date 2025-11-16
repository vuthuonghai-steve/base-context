# {{FLOW_NAME}}

## Overview

**Domain**: {{FLOW_DOMAIN}}
**Complexity**: {{FLOW_COMPLEXITY}}
**Last Updated**: {{LAST_UPDATED}}

### Purpose
{{FLOW_PURPOSE}}

### Actors
- {{ACTOR_1}}
- {{ACTOR_2}}

### Preconditions
- {{PRECONDITION_1}}
- {{PRECONDITION_2}}

### Postconditions
- {{POSTCONDITION_1}}
- {{POSTCONDITION_2}}

## Flow Diagram

```
{{FLOW_DIAGRAM}}
```

### Detailed Steps

1. **{{STEP_1_NAME}}**
   - Actor: {{STEP_1_ACTOR}}
   - Action: {{STEP_1_ACTION}}
   - File: `{{STEP_1_FILE}}`
   - Function: `{{STEP_1_FUNCTION}}`

2. **{{STEP_2_NAME}}**
   - Actor: {{STEP_2_ACTOR}}
   - Action: {{STEP_2_ACTION}}
   - File: `{{STEP_2_FILE}}`
   - Function: `{{STEP_2_FUNCTION}}`

3. **{{STEP_3_NAME}}**
   - Actor: {{STEP_3_ACTOR}}
   - Action: {{STEP_3_ACTION}}
   - File: `{{STEP_3_FILE}}`
   - Function: `{{STEP_3_FUNCTION}}`

## Data Contracts

### Input Data

```typescript
{{INPUT_DATA_INTERFACE}}
```

**Validation Rules:**
- {{VALIDATION_RULE_1}}
- {{VALIDATION_RULE_2}}

### Output Data

```typescript
{{OUTPUT_DATA_INTERFACE}}
```

### State Changes

| Entity | Before | After |
|--------|--------|-------|
| {{ENTITY_1}} | {{STATE_BEFORE_1}} | {{STATE_AFTER_1}} |
| {{ENTITY_2}} | {{STATE_BEFORE_2}} | {{STATE_AFTER_2}} |

## Error Handling

### Error Scenarios

| Error Code | Condition | HTTP Status | User Message | Recovery Action |
|------------|-----------|-------------|--------------|-----------------|
| {{ERROR_CODE_1}} | {{ERROR_CONDITION_1}} | {{HTTP_STATUS_1}} | {{USER_MESSAGE_1}} | {{RECOVERY_1}} |
| {{ERROR_CODE_2}} | {{ERROR_CONDITION_2}} | {{HTTP_STATUS_2}} | {{USER_MESSAGE_2}} | {{RECOVERY_2}} |
| {{ERROR_CODE_3}} | {{ERROR_CONDITION_3}} | {{HTTP_STATUS_3}} | {{USER_MESSAGE_3}} | {{RECOVERY_3}} |

### Error Flow Diagram

```
{{ERROR_FLOW_DIAGRAM}}
```

### Rollback Strategy

{{ROLLBACK_STRATEGY}}

## Security Considerations

### Authentication
- {{AUTH_REQUIREMENT_1}}
- {{AUTH_REQUIREMENT_2}}

### Authorization
- {{AUTHZ_REQUIREMENT_1}}
- {{AUTHZ_REQUIREMENT_2}}

### Data Protection
- {{DATA_PROTECTION_1}}
- {{DATA_PROTECTION_2}}

### Audit Logging
- {{AUDIT_LOG_1}}
- {{AUDIT_LOG_2}}

## Performance Notes

### Expected Performance
- Response Time: {{EXPECTED_RESPONSE_TIME}}
- Throughput: {{EXPECTED_THROUGHPUT}}

### Optimization Strategies
- {{OPTIMIZATION_1}}
- {{OPTIMIZATION_2}}

### Bottlenecks
- {{BOTTLENECK_1}}
- {{BOTTLENECK_2}}

### Caching
{{CACHING_STRATEGY}}

## Related Flows

### Upstream Flows
- [{{UPSTREAM_FLOW_1}}]({{UPSTREAM_FLOW_1_PATH}}) - {{UPSTREAM_FLOW_1_RELATION}}
- [{{UPSTREAM_FLOW_2}}]({{UPSTREAM_FLOW_2_PATH}}) - {{UPSTREAM_FLOW_2_RELATION}}

### Downstream Flows
- [{{DOWNSTREAM_FLOW_1}}]({{DOWNSTREAM_FLOW_1_PATH}}) - {{DOWNSTREAM_FLOW_1_RELATION}}
- [{{DOWNSTREAM_FLOW_2}}]({{DOWNSTREAM_FLOW_2_PATH}}) - {{DOWNSTREAM_FLOW_2_RELATION}}

### Alternative Flows
- [{{ALT_FLOW_1}}]({{ALT_FLOW_1_PATH}}) - {{ALT_FLOW_1_DESCRIPTION}}

## Testing Entry Points

### Unit Tests

```typescript
{{UNIT_TEST_EXAMPLE}}
```

**Test Cases:**
- {{TEST_CASE_1}}
- {{TEST_CASE_2}}
- {{TEST_CASE_3}}

### Integration Tests

```typescript
{{INTEGRATION_TEST_EXAMPLE}}
```

**Test Scenarios:**
- {{TEST_SCENARIO_1}}
- {{TEST_SCENARIO_2}}

### E2E Tests

```typescript
{{E2E_TEST_EXAMPLE}}
```

**User Scenarios:**
- {{USER_SCENARIO_1}}
- {{USER_SCENARIO_2}}

## Implementation Notes

### Key Files

| File Path | Purpose | Key Functions |
|-----------|---------|---------------|
| `{{FILE_1_PATH}}` | {{FILE_1_PURPOSE}} | {{FILE_1_FUNCTIONS}} |
| `{{FILE_2_PATH}}` | {{FILE_2_PURPOSE}} | {{FILE_2_FUNCTIONS}} |
| `{{FILE_3_PATH}}` | {{FILE_3_PURPOSE}} | {{FILE_3_FUNCTIONS}} |

### Database Operations

**Tables Accessed:**
- {{TABLE_1}} ({{TABLE_1_OPERATION}})
- {{TABLE_2}} ({{TABLE_2_OPERATION}})

**Queries:**
```sql
{{KEY_QUERY_1}}
```

### External Dependencies

- {{EXTERNAL_DEP_1}}: {{EXTERNAL_DEP_1_PURPOSE}}
- {{EXTERNAL_DEP_2}}: {{EXTERNAL_DEP_2_PURPOSE}}

## Edge Cases

### Edge Case 1: {{EDGE_CASE_1_NAME}}
**Scenario**: {{EDGE_CASE_1_SCENARIO}}
**Handling**: {{EDGE_CASE_1_HANDLING}}

### Edge Case 2: {{EDGE_CASE_2_NAME}}
**Scenario**: {{EDGE_CASE_2_SCENARIO}}
**Handling**: {{EDGE_CASE_2_HANDLING}}

## Monitoring & Alerts

### Metrics to Track
- {{METRIC_1}}
- {{METRIC_2}}
- {{METRIC_3}}

### Alert Conditions
- {{ALERT_CONDITION_1}}
- {{ALERT_CONDITION_2}}

## Change History

| Date | Author | Changes |
|------|--------|---------|
| {{CHANGE_DATE_1}} | {{CHANGE_AUTHOR_1}} | {{CHANGE_DESC_1}} |
| {{CHANGE_DATE_2}} | {{CHANGE_AUTHOR_2}} | {{CHANGE_DESC_2}} |

---
*Token count: ~{{TOKEN_COUNT}} (target: <2500)*

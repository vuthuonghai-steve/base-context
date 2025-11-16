# Database Architecture

## Overview

Database: **{{DATABASE_TYPE}} {{DATABASE_VERSION}}**
ORM/Query Builder: **{{ORM_SOLUTION}}**

## Schema Design

### Entity Relationship Diagram

```
{{ERD_DIAGRAM}}
```

## Tables

### Core Tables

#### Users Table
```sql
{{USERS_TABLE_SCHEMA}}
```

**Indexes:**
- Primary key: `id`
- Unique: `email`
- Index: `created_at`

**Relationships:**
- Has many: {{USER_RELATIONSHIPS}}

#### {{TABLE_2_NAME}} Table
```sql
{{TABLE_2_SCHEMA}}
```

**Indexes:**
{{TABLE_2_INDEXES}}

**Relationships:**
{{TABLE_2_RELATIONSHIPS}}

#### {{TABLE_3_NAME}} Table
```sql
{{TABLE_3_SCHEMA}}
```

**Indexes:**
{{TABLE_3_INDEXES}}

**Relationships:**
{{TABLE_3_RELATIONSHIPS}}

## Relationships

### One-to-Many

```
{{ONE_TO_MANY_EXAMPLE}}
```

### Many-to-Many

```
{{MANY_TO_MANY_EXAMPLE}}
```

### One-to-One

```
{{ONE_TO_ONE_EXAMPLE}}
```

## Data Types

### Standard Types
- **ID**: UUID hoặc BIGINT AUTO_INCREMENT
- **Timestamps**: TIMESTAMP WITH TIME ZONE
- **Text**: VARCHAR(n) cho limited text, TEXT cho unlimited
- **Numbers**: INTEGER, BIGINT, DECIMAL(p,s)
- **Boolean**: BOOLEAN
- **JSON**: JSON hoặc JSONB (PostgreSQL)

### Custom Types

```sql
{{CUSTOM_TYPES}}
```

## Indexes

### Index Strategy

**Primary Indexes:**
- All primary keys
- Foreign keys
- Unique constraints

**Secondary Indexes:**
```sql
{{SECONDARY_INDEXES}}
```

**Composite Indexes:**
```sql
{{COMPOSITE_INDEXES}}
```

### Index Guidelines

**DO:**
- Index foreign keys
- Index columns used in WHERE clauses
- Index columns used in JOIN conditions
- Index columns used in ORDER BY

**DON'T:**
- Over-index (slows down writes)
- Index low-cardinality columns
- Index small tables

## Constraints

### Primary Keys
```sql
{{PRIMARY_KEY_EXAMPLES}}
```

### Foreign Keys
```sql
{{FOREIGN_KEY_EXAMPLES}}
```

### Unique Constraints
```sql
{{UNIQUE_CONSTRAINT_EXAMPLES}}
```

### Check Constraints
```sql
{{CHECK_CONSTRAINT_EXAMPLES}}
```

## Migrations

### Migration Strategy

**Rules:**
- Never modify existing migrations
- Always create new migration for changes
- Test migrations on staging first
- Include rollback logic

### Migration Example

```sql
{{MIGRATION_EXAMPLE}}
```

### Rollback Example

```sql
{{ROLLBACK_EXAMPLE}}
```

## Query Patterns

### Common Queries

#### Get User with Related Data
```sql
{{GET_USER_QUERY}}
```

#### Paginated List
```sql
{{PAGINATED_QUERY}}
```

#### Search Query
```sql
{{SEARCH_QUERY}}
```

#### Aggregation Query
```sql
{{AGGREGATION_QUERY}}
```

## Transactions

### Transaction Usage

```typescript
{{TRANSACTION_EXAMPLE}}
```

### Transaction Guidelines

**Use transactions for:**
- Multiple related writes
- Data consistency requirements
- Financial operations
- Critical business logic

**Transaction best practices:**
- Keep transactions short
- Avoid user interaction during transaction
- Handle deadlocks
- Use appropriate isolation level

## Performance Optimization

### Query Optimization

**DO:**
```sql
-- Use indexes
SELECT * FROM users WHERE email = 'user@example.com';

-- Use LIMIT for pagination
SELECT * FROM posts ORDER BY created_at DESC LIMIT 20 OFFSET 0;

-- Use JOIN instead of subqueries when possible
SELECT u.*, p.title 
FROM users u 
JOIN posts p ON u.id = p.user_id;
```

**DON'T:**
```sql
-- Avoid SELECT *
SELECT * FROM users; -- Get only needed columns

-- Avoid N+1 queries
-- Use JOIN or eager loading instead

-- Avoid OR in WHERE clause
WHERE status = 'active' OR status = 'pending'; -- Use IN instead
```

### Connection Pooling

```typescript
{{CONNECTION_POOL_CONFIG}}
```

### Query Caching

```typescript
{{QUERY_CACHE_EXAMPLE}}
```

## Data Integrity

### Referential Integrity

```sql
{{REFERENTIAL_INTEGRITY_EXAMPLE}}
```

### Data Validation

**Database Level:**
```sql
{{DB_VALIDATION_EXAMPLE}}
```

**Application Level:**
```typescript
{{APP_VALIDATION_EXAMPLE}}
```

## Backup & Recovery

### Backup Strategy

**Daily Backups:**
- Full database backup
- Store in secure location
- Retention: {{BACKUP_RETENTION}}

**Point-in-Time Recovery:**
- Enable WAL archiving (PostgreSQL)
- Transaction log backups (MySQL)

### Backup Commands

```bash
{{BACKUP_COMMANDS}}
```

### Restore Commands

```bash
{{RESTORE_COMMANDS}}
```

## Scaling Strategy

### Vertical Scaling
- Increase server resources
- Optimize queries
- Add indexes

### Horizontal Scaling

#### Read Replicas
```
{{READ_REPLICA_DIAGRAM}}
```

**Configuration:**
```typescript
{{READ_REPLICA_CONFIG}}
```

#### Sharding
{{SHARDING_STRATEGY}}

### Partitioning

```sql
{{PARTITIONING_EXAMPLE}}
```

## Security

### Access Control

**Database Users:**
```sql
{{DB_USER_SETUP}}
```

**Permissions:**
```sql
{{PERMISSION_SETUP}}
```

### Encryption

**At Rest:**
- Database encryption
- Encrypted backups

**In Transit:**
- SSL/TLS connections
- Certificate validation

### SQL Injection Prevention

**DO:**
```typescript
// Use parameterized queries
db.query('SELECT * FROM users WHERE email = ?', [email]);

// Use ORM
User.findOne({ where: { email } });
```

**DON'T:**
```typescript
// Never concatenate user input
db.query(`SELECT * FROM users WHERE email = '${email}'`);
```

## Monitoring

### Key Metrics

- Query performance
- Connection pool usage
- Slow queries
- Deadlocks
- Replication lag (if using replicas)

### Slow Query Log

```sql
{{SLOW_QUERY_CONFIG}}
```

### Monitoring Queries

```sql
{{MONITORING_QUERIES}}
```

## Maintenance

### Regular Tasks

**Daily:**
- Monitor slow queries
- Check replication status
- Review error logs

**Weekly:**
- Analyze query patterns
- Review index usage
- Check table sizes

**Monthly:**
- Vacuum/optimize tables
- Review and update statistics
- Archive old data

### Maintenance Commands

```sql
{{MAINTENANCE_COMMANDS}}
```

## Best Practices

### 1. Schema Design
- Normalize to 3NF (usually)
- Use appropriate data types
- Add constraints
- Document relationships

### 2. Indexing
- Index foreign keys
- Index frequently queried columns
- Monitor index usage
- Remove unused indexes

### 3. Queries
- Select only needed columns
- Use LIMIT for pagination
- Avoid N+1 queries
- Use EXPLAIN to analyze

### 4. Transactions
- Keep short
- Handle errors
- Use appropriate isolation level
- Avoid nested transactions

### 5. Security
- Use parameterized queries
- Principle of least privilege
- Encrypt sensitive data
- Regular security audits

---
*Token count: ~{{TOKEN_COUNT}} (target: <4000)*

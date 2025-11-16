# Database Architecture

## Overview

Database: **[TODO: DATABASE_TYPE] [TODO: DATABASE_VERSION]**
ORM/Query Builder: **[TODO: ORM_SOLUTION]**

## Schema Design

### Entity Relationship Diagram

```
[TODO: ERD_DIAGRAM]
```

## Tables

### Core Tables

#### Users Table
```sql
[TODO: USERS_TABLE_SCHEMA]
```

**Indexes:**
- Primary key: `id`
- Unique: `email`
- Index: `created_at`

**Relationships:**
- Has many: [TODO: USER_RELATIONSHIPS]

#### [TODO: TABLE_2_NAME] Table
```sql
[TODO: TABLE_2_SCHEMA]
```

**Indexes:**
[TODO: TABLE_2_INDEXES]

**Relationships:**
[TODO: TABLE_2_RELATIONSHIPS]

#### [TODO: TABLE_3_NAME] Table
```sql
[TODO: TABLE_3_SCHEMA]
```

**Indexes:**
[TODO: TABLE_3_INDEXES]

**Relationships:**
[TODO: TABLE_3_RELATIONSHIPS]

## Relationships

### One-to-Many

```
[TODO: ONE_TO_MANY_EXAMPLE]
```

### Many-to-Many

```
[TODO: MANY_TO_MANY_EXAMPLE]
```

### One-to-One

```
[TODO: ONE_TO_ONE_EXAMPLE]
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
[TODO: CUSTOM_TYPES]
```

## Indexes

### Index Strategy

**Primary Indexes:**
- All primary keys
- Foreign keys
- Unique constraints

**Secondary Indexes:**
```sql
[TODO: SECONDARY_INDEXES]
```

**Composite Indexes:**
```sql
[TODO: COMPOSITE_INDEXES]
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
[TODO: PRIMARY_KEY_EXAMPLES]
```

### Foreign Keys
```sql
[TODO: FOREIGN_KEY_EXAMPLES]
```

### Unique Constraints
```sql
[TODO: UNIQUE_CONSTRAINT_EXAMPLES]
```

### Check Constraints
```sql
[TODO: CHECK_CONSTRAINT_EXAMPLES]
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
[TODO: MIGRATION_EXAMPLE]
```

### Rollback Example

```sql
[TODO: ROLLBACK_EXAMPLE]
```

## Query Patterns

### Common Queries

#### Get User with Related Data
```sql
[TODO: GET_USER_QUERY]
```

#### Paginated List
```sql
[TODO: PAGINATED_QUERY]
```

#### Search Query
```sql
[TODO: SEARCH_QUERY]
```

#### Aggregation Query
```sql
[TODO: AGGREGATION_QUERY]
```

## Transactions

### Transaction Usage

```typescript
[TODO: TRANSACTION_EXAMPLE]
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
[TODO: CONNECTION_POOL_CONFIG]
```

### Query Caching

```typescript
[TODO: QUERY_CACHE_EXAMPLE]
```

## Data Integrity

### Referential Integrity

```sql
[TODO: REFERENTIAL_INTEGRITY_EXAMPLE]
```

### Data Validation

**Database Level:**
```sql
[TODO: DB_VALIDATION_EXAMPLE]
```

**Application Level:**
```typescript
[TODO: APP_VALIDATION_EXAMPLE]
```

## Backup & Recovery

### Backup Strategy

**Daily Backups:**
- Full database backup
- Store in secure location
- Retention: [TODO: BACKUP_RETENTION]

**Point-in-Time Recovery:**
- Enable WAL archiving (PostgreSQL)
- Transaction log backups (MySQL)

### Backup Commands

```bash
[TODO: BACKUP_COMMANDS]
```

### Restore Commands

```bash
[TODO: RESTORE_COMMANDS]
```

## Scaling Strategy

### Vertical Scaling
- Increase server resources
- Optimize queries
- Add indexes

### Horizontal Scaling

#### Read Replicas
```
[TODO: READ_REPLICA_DIAGRAM]
```

**Configuration:**
```typescript
[TODO: READ_REPLICA_CONFIG]
```

#### Sharding
[TODO: SHARDING_STRATEGY]

### Partitioning

```sql
[TODO: PARTITIONING_EXAMPLE]
```

## Security

### Access Control

**Database Users:**
```sql
[TODO: DB_USER_SETUP]
```

**Permissions:**
```sql
[TODO: PERMISSION_SETUP]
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
[TODO: SLOW_QUERY_CONFIG]
```

### Monitoring Queries

```sql
[TODO: MONITORING_QUERIES]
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
[TODO: MAINTENANCE_COMMANDS]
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
*Token count: ~[TODO: TOKEN_COUNT] (target: <4000)*

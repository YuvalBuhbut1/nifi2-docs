# 🗄️ Write to SQL DB

Insert, update, upsert or delete rows in a relational database with `PutDatabaseRecord` 🗄️. One FlowFile with thousands of records ➡️ one efficient batch ⚡.

```mermaid
flowchart LR
    A[Records<br/>JSON / CSV / Avro] --> P[PutDatabaseRecord<br/>Statement Type = UPSERT]
    D[🔌 DBCPConnectionPool] -.-> P
    P -->|success| OK[✅]
    P -->|retry| R[Retry later]
    P -->|failure| E[⚠️ Bad data]
```

## 1️⃣ Connection pool

See [Read from SQL DB ➡️ DBCPConnectionPool](../readers/read-from-sql-db.md#1️⃣-dbcpconnectionpool).

## 2️⃣ `PutDatabaseRecord`

| Property | Value | Notes |
|---|---|---|
| `Record Reader` | `JsonTreeReader` | |
| `Database Type` | `PostgreSQL` / `Oracle 12+` / `MS SQL 2012+` / `MySQL` / `Generic` | Needed for UPSERT syntax |
| `Statement Type` | `INSERT` / `UPDATE` / `UPSERT` / `INSERT_IGNORE` / `DELETE` | Or `Use statement.type Attribute` / `Use Record Path` |
| `Database Connection Pooling Service` | your pool | |
| `Schema Name` / `Table Name` | `sales` / `orders` | |
| `Update Keys` | `order_id` | For UPDATE / UPSERT (defaults to the primary key) |
| `Translate Field Names` | `true` | Matches `orderId` to `ORDER_ID`/`order_id` by removing `_` and ignoring case |
| `Unmatched Field Behavior` | `Ignore Unmatched Fields` | Extra JSON fields are skipped |
| `Unmatched Column Behavior` | `Fail on Unmatched Columns` / `Warn…` / `Ignore…` | Table columns with no field |
| `Maximum Batch Size` | `1000` | Rows per JDBC batch |
| `Rollback On Failure` | `false` | `true` = all‑or‑nothing per FlowFile, FlowFile stays in the queue on error |

## 🧠 Which statement type?

| Goal | Statement Type |
|---|---|
| Append only | `INSERT` |
| Insert or update by key ✅ idempotent | `UPSERT` |
| Insert, skip if exists | `INSERT_IGNORE` |
| Mixed per record | `Use Record Path` + `Statement Type Record Path` = `/op` |

## 💡 Good to know

- Prefer `PutDatabaseRecord` over `ConvertJSONToSQL` + `PutSQL`: one processor, whole batches, much faster.
- `Database Dialect Service` can be used instead of `Database Type`.
- `Column Name Translation Strategy` gives finer control when `Translate Field Names` = `true`.

## 🧯 Troubleshooting

| Error | Fix |
|---|---|
| `Cannot map field 'x' to any column` | Field name doesn't match: check `Translate Field Names`, column names |
| `ORA-00001` / `duplicate key` | Use `UPSERT` |
| `UPSERT not supported for Generic` | Set the right `Database Type` |
| `Value too large for column` | Data longer than the column, validate or truncate first |

# 🗄️ Read from SQL DB

Read rows from relational databases (Oracle, PostgreSQL, SQL Server, MySQL...) via JDBC 🗄️.

## 🧭 Which processor?

| Need | Processor |
|---|---|
| 🔁 Incrementally read **new rows** of a table | `QueryDatabaseTableRecord` |
| 🧮 Run any **SQL query** (on a schedule or per FlowFile) | `ExecuteSQLRecord` |
| 📦 Read a **huge** table in parallel | `GenerateTableFetch` ➡️ `ExecuteSQLRecord` |
| 🗂️ List the tables of a DB | `ListDatabaseTables` |

All need a `DBCPConnectionPool` (or `HikariCPConnectionPool`).

## 1️⃣ `DBCPConnectionPool`

| Property | Value |
|---|---|
| `Database Connection URL` | `jdbc:postgresql://db.internal:5432/orders` · `jdbc:oracle:thin:@//db:1521/ORCL` · `jdbc:sqlserver://db:1433;databaseName=orders;encrypt=true` |
| `Database Driver Class Name` | `org.postgresql.Driver` · `oracle.jdbc.OracleDriver` · `com.microsoft.sqlserver.jdbc.SQLServerDriver` |
| `Database Driver Locations` | Path to the driver `.jar` <!-- TODO(sierra): where JDBC drivers live on NaaS / how to request one --> |
| `Database User` / `Password` | `#{db.user}` / `#{db.password}` 🔒 |
| `Max Total Connections` | `8` |
| `Validation Query` | `SELECT 1` (Oracle: `SELECT 1 FROM DUAL`) |

## 2️⃣ Incremental: `QueryDatabaseTableRecord`

```mermaid
flowchart LR
    Q[QueryDatabaseTableRecord<br/>🎯 Primary node<br/>Max-value column = updated_at] -->|success| P[Process...]
```

| Property | Value |
|---|---|
| `Database Connection Pooling Service` | your pool |
| `Database Type` | `Generic` / `Oracle 12+` / `PostgreSQL` / `MS SQL 2012+`... (or a Database Dialect Service) |
| `Table Name` | `orders` |
| `Columns to Return` | `id, customer, amount, updated_at` |
| `Maximum-value Columns` | `updated_at` (or an increasing `id`) |
| `Additional WHERE Clause` | `status <> 'DRAFT'` |
| `Initial Load Strategy` | `Start at Beginning` (read existing rows first) or `Start at Current Maximum Values` (only rows added from now on) |
| `Record Writer` | `JsonRecordSetWriter` / `AvroRecordSetWriter` |
| `Max Rows Per FlowFile` | `10000` |

It remembers the **max value** it saw (processor state) and next time reads only rows above it ✅. Run it on the **primary node** only.

## 3️⃣ Any query: `ExecuteSQLRecord`

| Property | Value |
|---|---|
| `SQL Query` | `SELECT * FROM orders WHERE customer = '${customer.id}'` |
| `Record Writer` | your writer |
| `Max Rows Per FlowFile` | `10000` |
| `SQL Pre-Query` / `SQL Post-Query` | e.g. `ALTER SESSION SET ...` |

With an incoming FlowFile, the query runs **per FlowFile** (great for lookups); without one, it runs on the schedule.

## 💡 Good to know

- Prefer the `*Record` variants (`ExecuteSQLRecord`, `QueryDatabaseTableRecord`): you choose the output format (JSON, CSV, Avro…) with a Record Writer.
- `Database Dialect Service` (`StandardDatabaseDialectService`) can replace the `Database Type` list.
- `Password Source` = `PASSWORD_PROVIDER` on the pool for IAM/Vault‑style passwords.

## 🧯 Troubleshooting

See [Bulletin errors ➡️ Databases](../../06-cheat-sheet/common-difficulties/bulletin-errors.md#%EF%B8%8F-databases).
